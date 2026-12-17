// Offline retrieval eval: zero API cost, deterministic.
// For every curated Q&A title (the canonical set) plus paraphrase cases in
// cases.json, embed the query with the same model the client uses and check
// the right Q&A ranks first (and the QA appears in the top-3 QA hits).
// Run: npm run eval:retrieval
import fs from "node:fs";
import path from "node:path";
import { pipeline } from "@huggingface/transformers";

const ROOT = path.resolve(import.meta.dirname, "..");
const MODEL = "Xenova/all-MiniLM-L6-v2";

const items = JSON.parse(fs.readFileSync(path.join(ROOT, "public/rag/chunks.json"), "utf8"));
const index = JSON.parse(fs.readFileSync(path.join(ROOT, "public/rag/embeddings.json"), "utf8"));
const vectors = index.vectors.map((v) => Float32Array.from(v));
const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };

const extractor = await pipeline("feature-extraction", MODEL, { dtype: "q8" });
async function embed(text) {
  const out = await extractor([text], { pooling: "mean", normalize: true });
  return out[0].data;
}

const cases = [];
for (const it of items.filter((x) => x.kind === "qa")) {
  cases.push({ q: it.title, expectNum: it.num, label: "canonical" });
}
const extra = JSON.parse(fs.readFileSync(path.join(ROOT, "evals/cases.json"), "utf8")).cases;
for (const c of extra) cases.push({ ...c, label: "paraphrase" });

let pass = 0, top3pass = 0;
const failures = [];
for (const c of cases) {
  const qv = await embed(c.q);
  const scored = items
    .map((item, i) => ({ item, score: dot(qv, vectors[i]) }))
    .sort((a, b) => b.score - a.score);
  const topQa = scored.filter((s) => s.item.kind === "qa");
  const top1 = topQa[0]?.item.num;
  const inTop3 = topQa.slice(0, 3).some((s) => s.item.num === c.expectNum);
  if (top1 === c.expectNum) pass++;
  else failures.push({ q: c.q, label: c.label, expected: c.expectNum, got: top1, score: topQa[0]?.score.toFixed(3) });
  if (inTop3) top3pass++;
}

console.log(`retrieval eval: ${pass}/${cases.length} top-1 QA exact (${top3pass}/${cases.length} in top-3)`);
if (failures.length) {
  console.log("failures:");
  for (const f of failures) console.log(`  [${f.label}] "${f.q}" -> expected #${f.expected}, got #${f.got} (${f.score})`);
  process.exitCode = 1;
}
