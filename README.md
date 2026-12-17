# 2027 Vancouver Budget Explorer
<img width="1321" height="923" alt="image" src="https://github.com/user-attachments/assets/e3850e14-e4ab-46cb-88cb-c749d34905ca" />

Explore the City of Vancouver's proposed 2027 budget by asking simple questions: plain-language answers, charts, and every number cited to a page in the official budget document.

- 46 Q&As in ten sidebar groups: the four theme groups (Basics, Where the money comes from, Where the money goes, What's changing) plus six audience groups (For homeowners, For renters, For small business, For journalists & city watchers, For parents & schools, For students).
- Collapsible sidebar categories with search that also matches category titles.
- AI chat (beta): grounded answers from the budget document (Cloudflare Worker + Gemini free tier), page citations, follow-up suggestions, and a retrieval-only fallback when the AI allowance runs out. Worker setup: [worker/README.md](worker/README.md).
- Chat accuracy evals: `npm run eval:retrieval` (offline, free) and `npm run eval:llm` (end-to-end against the worker, ~1 call per case).
- Dollar examples on the tax and utility cards (median single-family home, pp. 64-65).
- Site title: "2027 - Vancouver Budget Explorer"; favicon derived from the City of Vancouver lotus mark.

- Build plan: [budget-explorer-plan.md](budget-explorer-plan.md)
- Status: see [PROJECT_STATUS.md](PROJECT_STATUS.md)

Live: https://karls.design/2027-vancouver-budget/
