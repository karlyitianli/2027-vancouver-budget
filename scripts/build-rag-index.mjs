// Build-time RAG index: chunks the budget text by page, embeds with
// all-MiniLM-L6-v2 (q8), writes public/rag/*.json used by the client chat.
import fs from "node:fs";
import path from "node:path";
import { pipeline } from "@huggingface/transformers";

const ROOT = path.resolve(import.meta.dirname, "..");
const MODEL = "Xenova/all-MiniLM-L6-v2";
const DIM = 384;

// ---- 1. Chunk the budget text by page -------------------------------
const text = fs.readFileSync(path.join(ROOT, "budget-text.txt"), "utf8");
const parts = text.split(/=== PAGE (\d+) ===\n?/);
// parts[0] is preamble; then pairs of [page, body]
const pages = [];
for (let i = 1; i < parts.length; i += 2) {
  pages.push({ page: Number(parts[i]), body: parts[i + 1] ?? "" });
}
console.log("pages:", pages.length);

const chunks = [];
function pushChunk(page, body) {
  const t = body.replace(/\s+/g, " ").trim();
  if (t.length < 60) return; // skip page numbers / whitespace
  chunks.push({ kind: "page", page, text: t });
}
for (const { page, body } of pages) {
  const paras = body.split(/\n\s*\n/).map((p) => p.replace(/\s+/g, " ").trim()).filter(Boolean);
  let buf = "";
  for (const p of paras) {
    if ((buf + " " + p).length > 1200 && buf.length > 200) {
      pushChunk(page, buf);
      buf = p;
    } else {
      buf = buf ? buf + "\n" + p : p;
    }
  }
  if (buf) pushChunk(page, buf);
}
console.log("page chunks:", chunks.length);

// ---- 2. Curated Q&A entries from src/data/budget.ts ------------------
const src = fs.readFileSync(path.join(ROOT, "src/data/budget.ts"), "utf8");
const start = src.indexOf("export const questions: Question[] = [");
const arrText = src.slice(src.indexOf("[", start), src.indexOf("\n];", start) + 2);
const P = new Proxy({}, { get: () => 0 }); // cite page refs unused here
const questions = eval(arrText); // plain data literal, safe here
const qaEntries = questions.map((q) => ({
  kind: "qa",
  id: q.id,
  num: q.num,
  group: q.group,
  title: q.title,
  blurb: q.blurb,
  body: q.body.join(" "),
}));
console.log("curated QAs:", qaEntries.length);

const items = [...chunks, ...qaEntries];
const inputs = items.map((c) =>
  c.kind === "qa" ? `${c.title}. ${c.blurb}. ${c.body.slice(0, 800)}` : c.text
);

// ---- 3. Embed ---------------------------------------------------------
const extractor = await pipeline("feature-extraction", MODEL, { dtype: "q8" });
const out = await extractor(inputs.slice(0, 8), { pooling: "mean", normalize: true });
console.log("warmup batch ok:", out.dims);
const vectors = [];
for (let i = 0; i < inputs.length; i += 32) {
  const batch = inputs.slice(i, i + 32);
  const res = await extractor(batch, { pooling: "mean", normalize: true });
  for (let j = 0; j < batch.length; j++) {
    vectors.push(Array.from(res[j].data, (v) => Math.round(v * 1e4) / 1e4));
  }
  if (i % 128 === 0) console.log("embedded", i + batch.length, "/", inputs.length);
}

// ---- 4. Quick retrieval eval -----------------------------------------
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const testQueries = [
  ["How much is the police budget?", "out"],
  ["What is the property tax rate?", "basics"],
  ["Does the city have a budget deficit?", "out"],
  ["What's in the budget for childcare?", "parent"],
  ["Do renters pay property tax?", "renter"],
  ["What is the Empty Homes Tax?", "h-owner"],
  ["How much are utility fees going up?", "in"],
  ["What is being built with the capital budget?", "out"],
  ["Who decides the budget?", "basics"],
  ["What is the infrastructure levy?", "h-owner"],
];
const qRes = await extractor(testQueries.map(([q]) => q), { pooling: "mean", normalize: true });
for (let t = 0; t < testQueries.length; t++) {
  const qv = Array.from(qRes[t].data);
  const scored = items.map((c, i) => ({ i, s: dot(qv, vectors[i]) }));
  scored.sort((a, b) => b.s - a.s);
  const top3 = scored.slice(0, 3).map(({ i, s }) => {
    const c = items[i];
    return c.kind === "qa" ? `qa:${c.id}(${s.toFixed(2)})` : `p${c.page}(${s.toFixed(2)})`;
  });
  console.log(`Q: ${testQueries[t][0]} -> ${top3.join(", ")}`);
}

// ---- 5. Write assets ---------------------------------------------------
const outDir = path.join(ROOT, "public/rag");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "chunks.json"), JSON.stringify(items));
fs.writeFileSync(
  path.join(outDir, "embeddings.json"),
  JSON.stringify({ model: MODEL, dim: DIM, vectors })
);
console.log("wrote public/rag:", items.length, "items");
