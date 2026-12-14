# 2027 Vancouver Budget Explorer — Build Plan

Draft for review, Dec 14, 2026. Updates: RAG chat milestone (sections 9-10); City of Vancouver visual style + Noto Sans (section 6). Target home: **karls.design/2027-vancouver-budget**

## 1. Goal

A static web app that lets anyone explore Vancouver's proposed 2027 budget by asking simple questions and getting plain-language answers backed by charts and page citations from the official budget document (363-page PDF, source of truth for every number shown).

Success looks like: a visitor lands, sees a short list of plain questions, clicks one, reads a 2-sentence answer with a chart, and can trace every number back to a page in the PDF.

## 2. Core concept: Q&A first

The site is a curated Q&A, not a data dump. Each question page has:

- The question, asked the way a person would ask it
- A short answer (1–2 sentences, bolded key numbers)
- One or two supporting charts
- A "Where this comes from" line citing the exact budget PDF page
- Optional drill-down links to related questions

Question set is fixed and curated (no search index needed for v1), with a client-side filter box on top.

## 3. Tech stack

Chosen to match the conventions already running in your repos (Vigil's stack, IBM Plex Sans, GH Pages deploys) so this repo feels familiar:

| Layer | Choice | Why |
|---|---|---|
| Build | Vite 8 | Same as Vigil; static output, fast builds, GH Pages friendly |
| UI | React 19 + TypeScript | Matches your existing repos |
| Styling | Tailwind CSS 4 + shadcn/ui | Your established component system, themed to the City's visual language (section 6) |
| Fonts | Noto Sans (Google Fonts) | Per Karl; City-of-Vancouver civic look. Fallback stack: Helvetica Neue, Helvetica, system-ui |
| Charts | Recharts | Already in Vigil; donut/bar/stacked/waterfall all covered |
| Routing | React Router, browser history mode with Vite `base: '/2027-vancouver-budget/'` | Subpath deploy under karls.design like Vigil/Wordle |
| Data | Static typed JSON in `src/data/` (no backend, no DB) | The budget is a fixed document; static data = zero hosting cost, instant loads |
| Search | Client-side filter over question titles (no library, or fuse.js if needed) | ~30–40 questions don't need real search |
| Tests | Vitest: data-integrity checks (category sums must equal stated totals) | Catches extraction typos before they ship |
| Lint | oxlint | Matches Vigil |
| Deploy | GitHub Actions → GH Pages (`configure-pages` / `upload-pages-artifact` / `deploy-pages`, same workflow shape as Vigil) | One `git push` = live site |
| Analytics | None (v1) | Keep it simple; add later if you want usage data |
| Chat / RAG | Deferred to milestone 2 | See sections 9-10 for that stack |

No server, no CMS, no database. Everything renders client-side from checked-in JSON.

## 4. Content pipeline (PDF → JSON)

1. `scripts/extract.py` (pypdf) pulls budget tables into structured JSON: revenue sources, spend by service, capital projects, tax math, with a `source_page` field on every record.
2. Chart images in the PDF that don't extract as text get keyed in manually from the document values, still with page cites.
3. A `questions.json` file maps each question → answer copy → chart config → citations. Answers are hand-written plain language; numbers are injected from JSON so they can't drift from the data.
4. Vitest validates: every category breakdown sums to its stated total, every citation points at a real page.

Note: the City's site blocks automated fetches of the PDF, but the file is already downloaded and in hand, so extraction is unblocked.

## 5. Starter questions (v1, kept as simple as asked)

**Basics**
1. What is the Vancouver budget? → $2.57B operating + $933M capital in 2027
2. Who decides the budget? → Council votes Dec 15, 2026; how the process works

**Where the money comes from**
3. What are the budget's primary sources? → donut chart of the $2.571B operating revenue (property taxes, fees, grants, etc.)
4. How much are property taxes going up? → 10.5%, shown as 8.5% (services) + 2.0% (Infrastructure Levy)
5. What about utility fees? → 4.9% combined (water 3.3%, sewer 6.0%, solid waste 5.1%)
6. What does the average homeowner pay? → median single-family home: 8.3% combined increase

**Where the money goes**
7. What is the budget going towards? → horizontal bar of spend by service/department
8. What's the police budget? (and fire, parks, library…) → department cards with YoY comparison
9. What is the capital budget for? → $933M in 2027, within the $3.5B 2027–2030 plan; top project categories

**What's changing**
10. Why is the budget bigger than last year? → waterfall: 7.8% cost pressures, 1.3% revenue offsets, 1.0% savings, 1.0% prior council direction, 2.0% new priorities, 2.0% levy
11. What's new this year? → new investments and the Infrastructure Levy explained

## 6. Site structure

- **Home**: the question list, grouped by the four sections above, with a filter box
- **Question page** (`/q/:id`): answer, charts, citation, related-question links
- **About/data page**: link to the official PDF, extraction method note, "not affiliated with the City" line
- Mobile-first; light mode follows the City of Vancouver's web language (dark mode not planned)

**Visual style: City of Vancouver (per your direction)**

- Official documentation exists and is now the style reference: the City's Visual Standards Guide (Corporate Policy CP00103, updated Feb 2018, policy.vancouver.ca), plus the live vancouver.ca site as the applied web reference
- Official palette, straight from the guide: Emblem Blue #0074c8, Emblem Green #61a644, Dark Blue #1e366c, Dark Green #4d8c3f, Amber #f6b332, Yellow #fcd700, Teal #5ab6b2 (extended palette also has Red #c21f32, Purple #872a90, Orange #ff5000, Brown #784e28)
- Typography: Noto Sans (your pick), fallback Helvetica Neue, Helvetica, system-ui. The City's guide does not name a web text face, so Noto Sans gives the same plain civic feel
- The City emblem/wordmark stays out: the guide only permits it on non-City materials when the City is a partner or funder. We use the palette and type, our own title lockup, and a "not affiliated with the City of Vancouver" line on the About page

## 7. Build phases

| Phase | Work | Est. |
|---|---|---|
| 0 | Extract PDF tables → JSON, validate sums | 2–3 h |
| 1 | Scaffold repo (Vite/React/Tailwind/shadcn), deploy pipeline live with a stub | 1 h |
| 2 | Q&A UI: home list + question page + filter | 2–3 h |
| 3 | Charts per question (Recharts) | 3–4 h |
| 4 | Polish: mobile, dark mode?, citations UI | 1–2 h |

Roughly 1–2 evenings. Each push updates PROJECT_STATUS.md per your standing rule.

## 8. Open decisions for you

1. Scope: operating budget only, or include capital plan detail (projects list) in v1?
2. Comparison year: 2026 actuals alongside 2027, or 2027 only?
3. ~~Look~~: settled, City of Vancouver style with Noto Sans.

## 9. Milestone 2: chat with RAG answers (after v1 ships)

A chat panel on the site where visitors ask anything in plain language ("how much is going to police?", "why did the sewer fee go up?") and get answers grounded strictly in the budget document.

**Behavior**

- Answers are built only from retrieved budget PDF content, cite the page numbers they came from, and link those citations to the site's question pages where one exists
- Anything the document doesn't answer gets a plain "the budget document doesn't cover that" instead of a guess
- Conversation context is kept per session so follow-ups ("what about 2026?") work
- A floating "Ask the budget" button site-wide, plus a full /chat page

**How it works**

1. Build-time: the PDF is chunked by document section (~500-800 tokens each), each chunk tagged with its page number and section title
2. Chunks are embedded once (Gemini text-embedding-004); vectors are committed to the repo (~1,000 chunks, a few MB)
3. Query time: the question is embedded, cosine similarity ranks all chunks, top ~6 are retrieved
4. The LLM answers using only those chunks, instructed to cite pages; the response streams in token by token

**Quality control**

- A fixed eval set of ~20 known questions with expected answers and page numbers runs whenever the prompt, chunking, or model changes
- Retrieval misses (question ranked below top-6) get reviewed before any model or chunking tweak ships

**Sequencing**: v1's curated Q&A ships first because it delivers the answer quality immediately and the extraction work it requires (section 4) is the same work RAG needs. Chat generalizes it; it doesn't replace it.

## 10. Recommended stack for the chat milestone

Key constraint: v1 is static on GH Pages, and GH Pages can't run server code. The chat needs one small server-side piece, kept separate so the main site's setup doesn't change.

| Layer | Choice | Why |
|---|---|---|
| Chat API | Cloudflare Worker (free tier) | One endpoint, no server to manage, global edge, free at this scale; karls.design GH Pages setup stays untouched |
| LLM | Gemini API (Flash-class model) | You already have a Google AI Studio key; free tier covers this traffic; strong at grounded answers with citations |
| Embeddings | Gemini text-embedding-004 | Same key; build-time only, so cost is one-time per budget update |
| Retrieval | No vector DB. ~1,000 vectors committed as JSON; the Worker computes cosine similarity in memory | A 363-page document is small; this is zero extra services, zero cost, and retrieval runs in milliseconds. Revisit only if the corpus grows |
| Streaming | SSE from the Worker; fetch + ReadableStream in React | Token-by-token answers without websockets |
| Secrets | Gemini key as a Worker secret; CORS allowlist for karls.design | The key never ships to the browser |
| Chat UI | shadcn/ui chat components on /chat | Matches the site's component system |
| Domain | Worker on a workers.dev URL (or api.karls.design CNAME later) | Zero DNS changes for v1 of the chat |

**Alternatives considered and why not**

- Next.js + Vercel with the Vercel AI SDK: consolidates streaming and chat UI helpers, but replaces the GH Pages deploy setup the rest of the plan builds on, for the sake of one endpoint
- A real vector database (Supabase pgvector, Pinecone, Cloudflare Vectorize): overkill for one document; adds a service and account to maintain for no accuracy gain at ~1,000 chunks
- Fully client-side (transformers.js embeddings in the browser): removes the Worker for retrieval, but ships a model download to every visitor and still needs a server-side key for the LLM, so it saves nothing where it matters

**Cost at expected scale**: effectively $0. Workers free tier (100k requests/day) and Gemini free tier both cover a personal site's traffic; the only real spend would come if this got heavy public traffic, at which point both have cheap paid tiers.
