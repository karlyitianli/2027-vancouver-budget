// End-to-end answer eval against the deployed worker (evals/llm-cases.json).
// Mirrors the client path: embed the query, take top page passages plus the
// curated Q&A card, POST to the worker, and check the streamed answer
// contains the expected facts. Costs one worker call per case.
// Run: npm run eval:llm   (override URL: EVAL_WORKER_URL=... npm run eval:llm)
import fs from "node:fs";
import path from "node:path";
import { pipeline } from "@huggingface/transformers";

const ROOT = path.resolve(import.meta.dirname, "..");
const MODEL = "Xenova/all-MiniLM-L6-v2";
const WORKER = process.env.EVAL_WORKER_URL || "https://2027-vancouver-budget-chat.karl-yitian-li.workers.dev/";

const items = JSON.parse(fs.readFileSync(path.join(ROOT, "public/rag/chunks.json"), "utf8"));
const index = JSON.parse(fs.readFileSync(path.join(ROOT, "public/rag/embeddings.json"), "utf8"));
const vectors = index.vectors.map((v) => Float32Array.from(v));
const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };

const extractor = await pipeline("feature-extraction", MODEL, { dtype: "q8" });
async function embed(text) {
  const out = await extractor([text], { pooling: "mean", normalize: true });
  return out[0].data;
}

const cases = JSON.parse(fs.readFileSync(path.join(ROOT, "evals/llm-cases.json"), "utf8")).cases;
let pass = 0;
const failures = [];
for (const c of cases) {
  const qv = await embed(c.q);
  const scored = items
    .map((item, i) => ({ item, score: dot(qv, vectors[i]) }))
    .sort((a, b) => b.score - a.score);
  const qa = scored.find((s) => s.item.kind === "qa" && s.score >= 0.65)?.item ?? null;
  const passages = [];
  const seen = new Set();
  for (const { item } of scored) {
    if (passages.length >= 3) break;
    if (item.kind !== "page" || seen.has(item.page)) continue;
    seen.add(item.page);
    passages.push({ page: item.page - 4, text: item.text }); // physical -> printed, mirrors src/lib/rag.ts
  }
  const body = passages;
  if (qa && passages.length) body.unshift({ page: passages[0].page, text: `Curated answer from this site's fact-checked Q&A #${qa.num} ("${qa.title}"). Key figures: ${qa.blurb}. Treat this as the most reliable source when it answers the question, and lead with its key figures verbatim: ${qa.body}` });
  const res = await fetch(WORKER, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question: c.q, history: [], passages: body.filter((p) => p.text).map(({ page, text }) => ({ page, text })) }),
  });
  const text = res.ok ? await res.text() : `HTTP ${res.status}: ${await res.text().catch(() => "")}`;
  const ok = res.ok && c.mustInclude.every((m) => text.includes(m));
  if (ok) pass++;
  else failures.push({ q: c.q, status: res.status, expected: c.mustInclude, answer: text.slice(0, 400) });
  console.log(`${ok ? "PASS" : "FAIL"}  ${c.q}`);
  if (!ok) console.log(`      expected ${JSON.stringify(c.mustInclude)}; got: ${text.slice(0, 200)}`);
}
console.log(`llm eval: ${pass}/${cases.length} passed`);
if (failures.length) process.exitCode = 1;
