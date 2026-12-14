# Chat + RAG plan (static build, option 1)

Goal: figure out the chat UI/UX for the budget explorer before committing to any LLM backend. Everything below runs on GitHub Pages with no backend, no API key, and no per-query cost. No code is built until this plan is approved.

## Build-time pipeline (one Node script, run in the dev workspace)
1. Chunk `budget-text.txt` on its `=== PAGE N ===` markers: one chunk per page, 363 total. Long pages split at ~1,200 chars, each keeping its page number.
2. Embed each chunk with all-MiniLM-L6-v2 (384 dims, ~23 MB ONNX) in the workspace, vectors pre-normalized so the client only does dot products.
3. Write two static assets into `public/rag/`:
   - `chunks.json`: page number, optional heading hint, text (~1-1.5 MB total)
   - `embeddings.json`: 363x384 floats (~0.6 MB as Float32 binary, more as JSON)
4. Script is committed and re-runnable; embeddings are artifacts, not secrets.

## Client runtime
1. Lazy-load the index the first time the chat opens (fetch, not bundled).
2. Embed the user's question in-browser with transformers.js (MiniLM, ~23 MB, cached after first use, roughly 1-4 s one-time).
3. Top-k = 4 by dot product, deduped to best chunk per page, query terms highlighted.

## Answer model v1 (no generation)
- Response = "here's what the budget says" card: top 2-3 passages, each with a page chip (p. 12) linking to the PDF.
- If the top match clears a high similarity bar, also surface the matching curated Q&A card above the passages, so the 46 hand-written answers stay the trusted layer.
- No answer found above a floor: honest "couldn't find that in the budget" state, not a fake answer.

## Chat UX v1 (the part we're actually testing)
- Floating chat bubble (bottom-right) that opens a right side panel on click, Karl's design call. The panel gives the conversation its own surface without pulling people off the page they are reading.
- Empty state: 4-6 starter questions seeded from the curated 46.
- Layout: user bubbles right, answer cards left, page chips inline.
- "Searching the budget..." indicator while the embed runs (matters on first query).
- Thin thumbs up/down on each answer, stored locally, so we can see what retrieval misses.
- One question at a time first pass; no follow-up threading yet.

## What v1 should teach us
- Does retrieval-only (real passages, real pages) feel useful without an LLM rewriting them?
- Do people tap page chips?
- Which fails more: embedding recall (right page not found) or snippet presentation (right page, unreadable excerpt)?

## Phase 2 (separate decision)
- Keep the retrieval layer; swap the answer layer for an LLM on a small serverless endpoint (Cloudflare Worker or similar) with key management and per-query cost. Same `/ask` UI, same citations.

## Updated Dec 14 ~3:30pm
- Karl picked the floating chat bubble opening a right side panel on click (replacing the earlier /ask route idea).

## Definition of done for v1
- 20-question test list (I'll write it into the repo with the script) retrieves the correct page for at least 17 of 20.
- Answer renders under 1 s once the model is cached.
- Model download stays at or under ~25 MB, on first chat open only.
- PROJECT_STATUS.md updated with the v1 notes.

## Not in scope
- LLM calls, any backend, any API key, analytics beyond local feedback.
