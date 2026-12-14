# PROJECT STATUS — 2027 Vancouver Budget Explorer

Last updated: Dec 14, 2026 (Fo)

## What this is
A static web app for exploring the City of Vancouver's proposed 2027 budget in a curated Q&A format: simple questions ("What is the Vancouver budget?", "What are its primary sources?"), plain-language answers with charts, and every number cited to a page in the official budget PDF (363 pages, the single source of truth). Future milestone: a chat feature with RAG answers grounded in the same document.

## Current status: planning + design, no app code yet

### What exists
- `budget-explorer-plan.md` — full build plan: goal, Q&A concept with 11 starter questions, tech stack (section 3), City of Vancouver visual standards + Noto Sans typography (section 6), milestones 1-8, RAG chat milestone + its stack (sections 9-10).
- `mockup-home.svg` / `mockup-home.png` — home-view mockup (1440x1240) in City of Vancouver visual language: navy #1e366c, blue #0074c8, green #61a644, Noto Sans with Helvetica Neue/system-ui fallback.
- Figma file for design review: https://www.figma.com/design/VafaNRjtu7GmJAZNJlwl0J/2027-Vancouver-Budget (named "2027 Vancouver Budget", anyone-with-link can view; currently holds the imported/flat mockup work, not yet auto-layout).

### Data source
- Official document: City of Vancouver Proposed 2027 Budget, 363-page PDF (proposed-budget-2027.pdf), pulled from syc.vancouver.ca (requires a browser user-agent to download; the plain fetch is bot-blocked). Key numbers for the plan's sample questions were extracted from pages 4-11 (contents, capital budget highlights).

### Decisions locked
- Stack: Vite 8 + React 19 + TypeScript, Tailwind CSS 4 + shadcn/ui, Recharts, Noto Sans font, oxlint, Vitest data-integrity checks. Static typed JSON in `src/data/`, no backend for v1.
- Routing/deploy: React Router browser history, Vite `base: '/2027-vancouver-budget/'`, GitHub Actions to GH Pages (same workflow shape as Vigil), live at karls.design/2027-vancouver-budget.
- RAG chat (later milestone): Cloudflare Worker chat API so GH Pages stays static; Gemini via Karl's existing Google AI Studio key; answers grounded only in the budget PDF with page citations; eval set to catch answer drift.

### Next steps (in order)
1. Scaffold the Vite/React/TS app with Tailwind 4 + shadcn/ui + Recharts (match conventions from the Vigil repo).
2. Extract the budget's key tables/figures into `src/data/*.json` with page citations; add Vitest integrity checks (category sums must equal stated totals).
3. Build the Q&A home view to match `mockup-home.svg`, then the per-question pages.
4. GH Pages deploy workflow; wire karls.design/2027-vancouver-budget.
5. Later: RAG chat milestone per plan sections 9-10.

## Repo notes
- Nothing is deployed yet; the site does not exist at karls.design/2027-vancouver-budget.
- Do not edit `budget-explorer-plan.md` numbers without re-checking them against the budget PDF page cited.
