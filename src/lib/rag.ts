// Client-side RAG over the City of Vancouver 2027 budget document.
// Index and embeddings are built ahead of time (scripts/build-rag-index.mjs)
// and served statically; the query is embedded in the browser.
import { PDF_PAGE_OFFSET } from "@/data/budget";

type PageChunk = { kind: "page"; page: number; text: string };
export type QaChunk = { kind: "qa"; id: string; num: number; title: string; blurb: string };
type Chunk = PageChunk | QaChunk;

export type RagAnswer = {
  qa: QaChunk | null;
  passages: { page: number; text: string; score: number }[];
};

let extractorPromise: Promise<((texts: string[], opts?: Record<string, unknown>) => Promise<unknown>) | null> | null = null;
let indexPromise: Promise<{ items: Chunk[]; vectors: Float32Array[] }> | null = null;

async function getIndex() {
  if (!indexPromise) {
    indexPromise = (async () => {
      const base = import.meta.env.BASE_URL;
      const [items, index] = await Promise.all([
        fetch(`${base}rag/chunks.json`).then((r) => r.json() as Promise<Chunk[]>),
        fetch(`${base}rag/embeddings.json`).then((r) => r.json()),
      ]);
      const vectors = (index.vectors as number[][]).map((v) => Float32Array.from(v));
      return { items, vectors };
    })();
  }
  return indexPromise;
}

async function getExtractor() {
  if (!extractorPromise) {
    extractorPromise = (async () => {
      try {
        const { pipeline, env } = await import("@huggingface/transformers");
        env.allowLocalModels = false;
        return await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", { dtype: "q8" });
      } catch (err) {
        console.error("embedding model failed to load", err);
        return null;
      }
    })();
  }
  return extractorPromise;
}

function dot(a: Float32Array, b: Float32Array) {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}

export async function ask(query: string): Promise<RagAnswer> {
  const [extractor, index] = await Promise.all([getExtractor(), getIndex()]);
  if (!extractor) throw new Error("search unavailable");
  const out = (await extractor([query], { pooling: "mean", normalize: true })) as {
    0: { data: Float32Array };
  };
  const qv = out[0].data;
  const scored = index.items
    .map((item, i) => ({ item, score: dot(qv, index.vectors[i]) }))
    .sort((a, b) => b.score - a.score);

  const qa = (scored.find((s) => s.item.kind === "qa" && s.score >= 0.65)?.item ?? null) as QaChunk | null;

  const passages: { page: number; text: string; score: number }[] = [];
  const seenPages = new Set<number>();
  for (const { item, score } of scored) {
    if (passages.length >= 3) break;
    if (item.kind !== "page" || seenPages.has(item.page)) continue;
    seenPages.add(item.page);
    // chunks.json stores physical PDF pages (printed p. 12 = physical 16);
    // everything downstream (chips, worker prompt) speaks printed pages.
    passages.push({ page: item.page - PDF_PAGE_OFFSET, text: item.text, score });
  }
  return { qa, passages };
}

export type Suggestion = { num: number; title: string };

// One embedding pass that returns the retrieval answer plus Perplexity-style
// follow-up suggestions: the nearest curated Q&As to the question, excluding
// the one already answered.
export async function askWithSuggestions(
  query: string,
): Promise<{ answer: RagAnswer; suggestions: Suggestion[] }> {
  const [extractor, index] = await Promise.all([getExtractor(), getIndex()]);
  if (!extractor) throw new Error("search unavailable");
  const out = (await extractor([query], { pooling: "mean", normalize: true })) as {
    0: { data: Float32Array };
  };
  const qv = out[0].data;
  const scored = index.items
    .map((item, i) => ({ item, score: dot(qv, index.vectors[i]) }))
    .sort((a, b) => b.score - a.score);

  const qa = (scored.find((s) => s.item.kind === "qa" && s.score >= 0.65)?.item ?? null) as QaChunk | null;

  const passages: { page: number; text: string; score: number }[] = [];
  const seenPages = new Set<number>();
  for (const { item, score } of scored) {
    if (passages.length >= 3) break;
    if (item.kind !== "page" || seenPages.has(item.page)) continue;
    seenPages.add(item.page);
    // chunks.json stores physical PDF pages (printed p. 12 = physical 16);
    // everything downstream (chips, worker prompt) speaks printed pages.
    passages.push({ page: item.page - PDF_PAGE_OFFSET, text: item.text, score });
  }

  const suggestions: Suggestion[] = scored
    .filter((s) => s.item.kind === "qa" && s.item.num !== (qa ? qa.num : null))
    .slice(0, 3)
    .map((s) => ({ num: (s.item as QaChunk).num, title: (s.item as QaChunk).title }));

  return { answer: { qa, passages }, suggestions };
}
