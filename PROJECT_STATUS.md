# PROJECT STATUS — 2027 Vancouver Budget Explorer

Independent Q&A site that makes the City of Vancouver's Proposed 2027 Budget
(363-page PDF) easy to read. Every number is cited to a printed page of the
document. Live: https://karls.design/2027-vancouver-budget/ (GitHub Pages,
deploys on push to main).

Updated: Dec 17, 2026.

## What exists now (v1, milestones 1 + home view of the Figma design)

- **Home page** implementing Figma frame "Home / Split screen v2" (node 13-2):
  - Header: City of Vancouver logo (vectors exported from the Figma frame),
    title block, nav (Questions / Charts / Data sources / Budget report ↗ / About).
  - Navy hero: "BUDGET / VANCOUVER 2027" headline and tagline over a
    Vancouver skyline photo (licensed stock image) with a navy gradient
    overlay, per Karl's Dec 14 Figma comment replacing the gradient look.
  - Left sidebar: search + 11 questions grouped (Basics; Where the money comes
    from; Where the money goes; What's changing) with one-line answers; click
    scrolls to the card and highlights it.
  - Right column: one answer card per question — stat cards, step cards, rate
    rows, Recharts donut (revenue sources), horizontal bars (spend by service),
    2026-vs-2027 police bars, and a waterfall for the 10.5% tax build-up.
  - Footer: data source + independent-project disclaimer.
- **Charts page**: the four charts standalone.
- **Data sources page**: the PDF link, extraction method, page-number note.
- **About page**: short about + open-source link.

## Data

- Source: https://syc.vancouver.ca/projects/2027-budget/proposed-budget-2027.pdf
- Key numbers extracted from printed pages 6, 7, 10-11, 12, 48, 49-50:
  $2.571B operating, $933M annual capital, 10.5% tax = 8.5% + 2.0% levy,
  utilities 4.9% (water 3.3% / sewer 6.0% / solid waste 5.1%), median
  single-family home +8.3% combined, police $527M→$559M (+$33M, 6%),
  revenue shares (property tax 56%, utility 21%), $3.5B 2027-2030 capital plan
  (~22% in 2027), waterfall 7.8% pressure − 1.3% revenue − 1.0% savings + 1.0%
  prior direction = 6.5% + 2.0% priorities + 2.0% levy.
- Citations use the printed page numbers ("12 | CITY OF VANCOUVER …").
- `src/data/budget.test.ts` guards data integrity (revenue shares sum to 100,
  amounts sum to $2,571M within rounding, waterfall arithmetic, sort order).

## Stack (same conventions as Vigil)

- Vite 8 + React 19 + TypeScript, Tailwind 4 (Tailwind-first theme in
  `src/index.css`), shadcn/ui components (`card`, `button`, `badge`), Recharts,
  React Router 7 with basename `/2027-vancouver-budget/`, Noto Sans via
  @fontsource (Helvetica/system-ui fallback), oxlint, Vitest.
- `npm run build` = `tsc -b && vite build` + postbuild copies index.html to
  404.html for SPA deep links.
- GH Pages workflow at `.github/workflows/deploy.yml` (matches Vigil's).

## Next steps (plan file: budget-explorer-plan.md)

1. Design pass with Karl: below-the-fold cards (Q4-Q11) follow the same card
   system as the approved frame; tune colors/spacing against the Figma file.
2. Milestone: RAG chat (plan sections 9-10) — Cloudflare Worker chat API,
   Gemini, answers grounded in the budget PDF with page citations.
3. Mobile pass (design frame is desktop-only right now).

## Known gaps

- Charts page reuses the card charts; no dedicated chart layouts yet.
- Q1's relative-size bar compares operating vs capital budget only.

## Dec 14 evening update

- Figma comments applied (file "2027 Vancouver Budget", Karl's comments Dec 14):
  - Hero background is now a Vancouver skyline photo (stock, licensed) under a
    navy gradient instead of the flat/gradient blue (comment on node 13-2).
  - Card drop shadows removed site-wide (comment on node 10-2); cards are now
    flat white with a border. The right-column scrollable answer-card feed
    matches the other comment on node 10-2 (was already built that way).
- Deploy: `.github/workflows/deploy.yml` (node 22, npm ci, build, GH Pages
  deploy, concurrency group `pages`, same pattern as Vigil). Repo Settings >
  Pages source switched to GitHub Actions (first run failed before this was
  set; pushes to main now build and deploy automatically).
- Site target: https://karls.design/2027-vancouver-budget/ (GH Pages project
  site, custom domain to be pointed after first deploy).

- Frame 17-871 comments applied (Karl's comments 12:09-12:12pm PT):
  - Header nav first item relabeled Questions -> Home.
  - Hero headline rewritten to "Vancouver's 2027 Budget" with "2027 Budget"
    highlighted in the white badge (supersedes the earlier "reorder" note).

- Audience sections added (Karl's Dec 14 1:14-1:15pm PT requests, "add 6 audience
  sections, don't replace the existing questions"): 31 new questions, total 42.
  Sidebar now has the original four theme groups plus six audience groups, each
  with 5+ questions grounded in the PDF (printed page numbers verified from the
  document footer): For homeowners (Empty Homes Tax -25% no wait, -$25M forecast,
  Infrastructure Levy, homeowner grant threshold $2.1M median, $1,447M total,
  named capital projects), For renters (city-for-renters direction p.154,
  ~$50M purpose-built rental over 10 years p.156, EHT net revenue -> affordable
  housing p.206, user fees, services), For small business (licence fees
  unchanged / permits +3.5% p.51, $149M licence & dev, parking +6% St. Paul's,
  inter-municipal licence p.232, ~$160M exemptions & grants p.35, CACs p.21),
  For journalists & city watchers (headline numbers, revenue movers, fastest
  growing service lines, downloading p.27, next steps Dec 15), For parents &
  schools (provincial school tax p.34, childcare p.68, parks $203M, library
  $72M / 20 branches p.108, fees), For students (city vs province, free/cheap
  services, capital plan, having a say, biggest expense). New variants "facts"
  (label/value rows) and "checks" (checklist) added to QuestionCard. Hero count
  now dynamic; data test updated to 42.

- Hero rebuilt to match Figma frame 17-1813 (Karl's Dec 14 1:22pm PT request):
  headline row first ("Vancouver's" + "2027 Budget" white badge at full headline
  size), tagline moved below, content column now centered max-w-6xl with
  left-aligned text, tighter headline-to-tagline spacing. Question count in the
  tagline stays dynamic (42).

- Sidebar rebuilt per frame 13-53 + Karl's Dec 14 1:25pm PT asks: card wraps the
  panel ("Questions" heading, count pill, right-aligned search icon, numbered
  questions, active highlight), and each category is collapsible with a caret
  toggle (all open by default, auto-expanded while searching).

- Search bug fix (Karl's Dec 14 1:31pm screenshot): searching "student" returned 0
  results because the filter matched only question title + blurb. Sidebar search now
  also matches category titles (FOR STUDENTS, FOR HOMEOWNERS, ...), so "student"
  surfaces the five For students Q&As.

- Site title updated to "2027 - Vancouver Budget Explorer" and favicon rebuilt
  (Karl's Dec 14 1:32-1:38pm PT requests). Favicon: vancouver.ca is
  Cloudflare-blocked for direct asset download, so the mark is derived from the
  in-repo City of Vancouver logo SVG (src/assets/cov-logo.svg): the lotus is
  isolated by connected-component analysis of the rendered logo, the crop is
  viewBox 70.5 20.5 62.6 43.45 with the CITY OF wordmark masked out (the lotus's
  right arc passes above it; VANCOUVER sits below the crop). public/favicon.svg,
  favicon.ico (16/32/48), apple-touch-icon.png (180), icon-512.png regenerated;
  index.html icon links keep the /2027-vancouver-budget/ base path.

- Three new Q&As (Karl's Dec 14 1:41-1:45pm PT requests), total 45:
  - "Who are the members of the city staff?" (Basics): the budget has no staff
    directory; it shows City Manager Donny van Dyk (p. 2) and departments led by
    General Managers reporting to the City Manager (glossary p. 357).
  - "How do I find my city council representative?" (Basics): council is elected
    at large, so no ward reps; 2026-2030 council named from p. 18 (Mayor Pete
    Fry + 10 councillors), contact via vancouver.ca.
  - "Does the city have a budget deficit?" (Where the money goes): no operating
    deficit - the City must balance its budget by legislation (p. 20); it does
    carry an estimated $500M/year infrastructure renewal deficit, with 72% of
    recreation facilities in poor or very poor condition, and the 2% levy
    shortens the renewal gap from ~40 years to ~20 (p. 71).

- Dollar examples added to q4/q5/q6 (Karl's Dec 14 1:47pm PT request), from the
  indicative impact tables (pp. 64-65, median single-family home $2,092,000):
  property taxes $4,042 -> $4,466 (+$424), utility fees $2,540 -> $2,665
  (+$125), combined $6,582 -> $7,131 (+$549). Dollar lines also added to the
  q4/q5/q6 card visuals. Data test updated to 45.

- README and PROJECT_STATUS refreshed (Karl's Dec 14 1:44pm PT request).

- Dec 14 ~1:45pm PT: two content updates.
  - Named capital projects in h-renew "What's being renewed or built?": childcare at
    Marpole-Oakridge CC (167 East 36th Ave) + Little Mountain Neighbourhood House (p. 68),
    childcare at Urban Native Youth Centre + Downtown South Firehall No. 8 (p. 70),
    Oakridge Civic Centre 70,000 sq ft (p. 112), Roundhouse CC HVAC/roofing (p. 123),
    Sunset Seniors + Marpole CC expansions completed 2026 (p. 112), West Broadway seniors
    centre + 7 daycares/350 spaces via CACs (p. 305).
  - New Basics Q&A q-rate "What is the property tax rate?" (p. 34 mechanism: levy divided
    by assessment base per property class; rising values don't raise revenue; effective
    City rates computed from the p. 64 table: ~0.21% median single-family, ~0.78% median
    business; doc does not print the rate itself). q4 body now cross-references it.
  - Questions: 46. Tests 5/5, build green.

- Dec 14 ~1:50pm PT: chart readability fixes (Karl's IMG_1134 + IMG_7814 notes).
  - TaxWaterfall (q4 "How much are property taxes going up?"): value labels printed on
    every segment (+/- with proper minus sign), two-line wrapped x labels replacing the
    overlapping single-line ticks, height 340->380. Diagnosis: labels were hover-only,
    deltas of 1-2% rendered as short slivers against a 0-12% axis, and nine long labels
    overlapped.
  - PoliceCompare (q8): $527M/$559M value labels on the bars; q8 body now states police
    is about 22% of the operating budget (computed) and names where 2027 money goes
    (in-house Police Training Academy at 351 Abbott St, p. 285, saves $1.6M in 2027;
    District 5, 88 officers covering DTES/Gastown/Chinatown, p. 286; $5M facility
    renovations, p. 150). Note: the document does not itemize the $33M increase itself.
  - Tests 5/5, build green.
- Dec 14 ~2:56pm PT: Fixed the City budget page link in the Data sources section (and site-wide) from the dead vancouver.ca/home/property-development/annual-budget.aspx URL to https://vancouver.ca/your-government/budgets.aspx (Karl's m296/m297, IMG_6891).

- Dec 14 ~2:45pm PT: RAG chat plan written to RAG_CHAT_PLAN.md per Karl's ask (plan only, nothing built): static build-time embedding of all 363 budget pages (all-MiniLM-L6-v2), ~1MB index in public/rag/, in-browser vector search, answer = top passages with page chips + curated Q&A fallback on strong matches, chat UI on a proposed /ask route awaiting Karl's design sign-off before build.

- Dec 14 ~3:35pm PT: RAG chat v1 shipped (per RAG_CHAT_PLAN.md, Karl picked option 1 + Notion-style panel). Build-time index: scripts/build-rag-index.mjs chunks budget-text.txt into 391 page chunks + 46 curated Q&As (437 items), embeds with all-MiniLM-L6-v2 (q8, 384-dim, normalized), writes public/rag/chunks.json (596KB) + embeddings.json (1.2MB). Build eval: 10/10 test queries hit the right Q&A or page. Client: src/lib/rag.ts lazy-loads the index and embeds the query in-browser via @huggingface/transformers (q8, ~23MB on first chat open, cached); dot-product top-k, curated Q&A card on >=0.65 match plus top 3 passages with page chips (PDF#page=N). UI: src/components/ChatPanel.tsx floating bubble bottom-right opening a Notion-style right side panel (header, lotus avatar "How can I help you today?", 4 starter questions, rounded composer with send, thumbs feedback local-only, honest failure state). Wired into App on all routes.

- Dec 14 ~4:35pm PT: Source lines reworked per Karl's feedback: one plain "Proposed 2027 Budget, City of Vancouver" label, then each cited page range as its own link ("pp. 10-11", "p. 7"), each opening the PDF in a new tab with a #page=N anchor (first page of the range). Chat panel page chips already followed this pattern.

- Dec 14 ~4:40pm PT: Page anchors offset by 4 per Karl's report (PDF's first 4 pages are covers/art with no printed number; printed p. 10 = PDF page 14). Added pdfUrlForPage()/PDF_PAGE_OFFSET=4 in budget.ts; Source lines and chat page chips now anchor to printed page + 4.

- Dec 14 ~4:45pm PT: Header wordmark per Karl's feedback: green line now "Vancouver Budget Explorer", gray line now "2027".

- Dec 14 ~4:48pm PT: Removed the green underline under each category header in the Questions sidebar per Karl's feedback; section headers retained.

- Dec 14 ~5:10pm PT: Header wordmark simplified to one line, "2027 Vancouver Budget Explorer"; grey "2027" subtitle removed per Karl's feedback.

- Dec 14 ~5:30pm PT: Added hover states and cursor-pointer per Karl's voice memo: question category headers now get a subtle background on hover, top navigation links transition on hover, and every interactive control (nav links, sidebar headers and rows, chat panel buttons) shows the pointer cursor.

## Dec 15 update: mobile responsiveness pass (Karl-reviewed)

Karl asked for mobile improvements and picked the approach for each item.
Breakpoints are unchanged (Tailwind v4 defaults; the site only uses `sm:` 640px
and `lg:` 1024px, nothing at md or above lg). What changed:

- **Hamburger menu below lg** (Karl's pick): a hamburger button in the header's
  right-hand corner (lg:hidden) opens a right-hand slide-over drawer reusing the
  budget chat drawer pattern. On the home page the drawer carries the full
  question panel (search, count pill, collapsible groups); picking a question
  closes the drawer and smooth-scrolls to the card. On other pages the drawer
  shows a note pointing home for question navigation.
- **Page links join the drawer below md**: the inline header nav is hidden
  below md (5 links do not fit a phone) and rendered as a stacked list at the
  top of the drawer.
- **Sidebar hidden below lg**: the question sidebar aside is `hidden lg:block`,
  so phones and tablets no longer get 46 questions stacked above the answers.
- **Content width capped below lg**: the home Q&A column is `max-w-3xl` and
  centered under lg (previously one full-width column up to max-w-7xl, long
  line lengths on tablets), full width at lg and up.
- **Tap targets bumped**: sidebar group toggles went from px-2 py-1 to
  px-3 py-2, question rows py-2 to py-2.5.
- **Header on phones**: bar height h-16 below sm (was h-20), logo h-8 below sm,
  and the "2027 Vancouver Budget Explorer" wordmark now shows compact
  (text-sm) on phones instead of hiding.

SiteHeader now imports QuestionPanel from QuestionSidebar (panel extracted so
the aside and the drawer render the same component). Build, oxlint, and the 5
vitest tests green. Deployed via the usual push-to-main GitHub Pages workflow.

Follow-up, same evening: Karl reviewed the mobile screenshot and had the green nav wordmark shortened from "2027 Vancouver Budget Explorer" to "2027 Budget Explorer".

## Dec 15, 2026 (evening) — Category caret alignment nudge
- QuestionSidebar: category row button right padding removed (`px-3` → `pl-3`), so the collapsible caret sits flush toward the panel's right rail instead of floating ~12px short of the search box edge. Karl flagged the spacing on mobile (Dec 15 screenshots).
- No other components touched; same evening as the mobile pass.
- Follow-up same evening: root cause found. `w-full` (width:100%) plus `-mx-3` shifts the row left but does not stretch it, so the row and caret stopped ~25px short of the content edge on the right. Dropped `w-full` (the flex button already fills its parent) and restored `px-3`; the row now bleeds 12px past the content edge on both sides and the caret sits on the content edge, aligned with the count pill and search box.
- Correction: `<button>` is fit-content by default, so removing w-full made category rows shrink to their label. Category rows now use `w-[calc(100%+1.5rem)]` with `-mx-3 px-3`: true 12px bleed both sides, caret right edge on the content edge.

## Dec 15, 2026 (~10:25pm) — Search icon moved to the left of the input
- QuestionSidebar: search icon now sits at `left-3` inside the search field; input padding flipped (`pl-4 pr-10` → `pl-10 pr-4`) so the placeholder clears the icon. Karl requested it (Dec 15 screenshot).

## December 15, 2026 (~10:30pm PT)

- Sticky header: the top nav now sticks to the viewport top while scrolling (z-30, below the slide-over overlay), so the Menu button stays reachable on long question scrolls.
- Nav consolidation at the lg breakpoint: the inline nav links (Home, Charts, Data sources, Budget report, About) now fold into the Menu drawer below 1024px; the inline row only shows from 1024px up. Drawer link list visibility moved from md to lg to match.
- Menu button: the hamburger icon is replaced with a text button that says "Menu" (rounded-lg, font-semibold, hover:bg-page, consistent with the drawer's Close row).
- QuestionSidebar: desktop sticky offset bumped lg:top-6 to lg:top-24 so the sidebar clears the now-sticky 80px header instead of sliding under it.
- Anchor scroll targets unchanged: question cards already carry scroll-mt-24, which clears the sticky header.
- Verified: build, vitest suite. Screenshots at 390/640/1024/1440 to follow.

## December 15, 2026 (~10:33pm PT)

- Breakpoint correction on the nav consolidation: "at 1024" read literally means the Menu drawer owns 1024px and below, so the inline nav now returns at xl (1280px+), not lg; the drawer link list follows (xl:hidden). At 1024 exactly the header shows the Menu button, not the inline row.

## December 15, 2026 (~10:45pm PT)

- Inline nav hover state (Karl's screenshot): the Menu button's hover treatment now applies to the xl+ inline nav links (Home, Charts, Data sources, Budget report, About). Each link is a rounded-lg pill with px-3 py-2 that fills bg-page and turns navy on hover; the active link (covblue) also picks up the fill. Row gap tightened to gap-0.5 with -mx-3 so text positions stay visually where they were.

## December 15, 2026 (~10:46pm PT)

- Accordion section spacing (Karl's devtools screenshot): the gap between the question-group accordion sections in the sidebar dropped from 20px to 16px (nav space-y-5 to space-y-4 on the section list; the group headers' own padding is unchanged).

## December 15, 2026 (late evening)

### Responsive behavior pass (Karl's three asks)
- **Fact rows stack on mobile:** RateRow (the label/note + big value rows, e.g. "City Manager / Donny van Dyk" and the q5 utility rates) is now `flex-col` below `sm` (640px) and keeps its side-by-side baseline row at sm+. Values keep their text-lg size, stacked under the label instead of colliding with it.
- **Waterfall x-axis labels:** root cause of the colliding axis labels was WaterfallTick only wrapping labels of 3+ words, so two-word labels ("Cost pressures", "Revenue increases") rendered on one line wider than their slot. Now any multi-word label wraps onto two lines; below 640px the ticks rotate -35deg with textAnchor end and the axis reserves 72px. Bars switched from fixed barSize 40 to maxBarSize 40 so they auto-shrink instead of overlapping the 9 slots on narrow screens.
- Audit of remaining cards at narrow widths (donut legend, police compare, stat card pairs, process steps, capital chips) found one more candidate: ServicesBar's YAxis reserves a fixed 215px for category labels, leaving only ~80px for the bars on a 390px screen. Reported to Karl, fix pending his call.

Commits this section: (see git log). Deploy via GitHub Pages Actions.

- Deep links to questions now scroll on load: App reads the URL hash (e.g. /#q14) and scrollIntoView after first render. The search-jump already used the same ids and scroll-mt-24; this completes the pattern so links to a question work from anywhere.
- Verification at phone width (390px): fact rows stacked correctly on q3, q4, q5 and q8; waterfall x-axis labels render rotated and separated on /charts (checked on the full charts page, same component as question 14); desktop waterfall labels wrap to two clean lines. Police compare and donut legend fine at 390.
- Audit findings still open: (1) ServicesBar YAxis reserves a fixed 215px for labels, leaving only about 80px of plot on a 390px screen - bars render as stubs with dead space to the right; proposed fix pending Karl's call. (2) The donut pie came back blank in two independent 390px full-page captures while its legend rendered; desktop renders it fine - unconfirmed whether that is a capture-tool artifact or a real phone issue.
- Added question deep links: /#q14 etc. scroll to that question after load (App useEffect on the URL hash). Auto-scroll could not be confirmed in the test browser; behavior on real devices unverified.
- Donut fix: the revenue donut rendered blank at 390px in two captures (legend fine, desktop fine). Moved the max-w-[340px] off the ResponsiveContainer onto a plain wrapper div so the recharts measuring div no longer combines width:100% with a max-width constraint that made it oscillate (it flip-flopped between 220px and 340px in the browser tree) and collapse to zero on resize.

## December 15, 2026 (11pm)

### Nav simplification + menu panel (Karl's six asks)
- "Data sources" removed everywhere: header inline nav, menu drawer, the /data-sources route and page deleted (the "*" fallback now serves Home for that URL; footer's source line untouched). Nav order in both the header and drawer is now Home, Charts, Budget report (external, arrow), About.
- Menu drawer shows the question navigation on every page. On the home page it scrolls to the picked question as before; off home it closes the drawer, navigates to /#qN, and Home now owns the hash scroll on mount (with a few-frame retry plus a 600ms retry for late chart layout shifts). The App-level deep-link effect moved to Home since App never remounts on route changes.
- Every drawer link (Home, Charts, Budget report, About) closes the panel; question picks already did.
- Donut tooltip: item text forced to near-black for every section (was inheriting the slice color, illegible on grey slices); slices that are not hovered now drop to 35% opacity so the hovered section reads as the highlight (Karl's "reduce opacity for sections that are not highlighted").
- Icon library answer: lucide-react (the City of Vancouver logo is a custom SVG asset).

Commits this section: (see git log). Tests 5/5 green.

### Deep-link scroll hardening (same evening)
- The one-shot smooth scrollIntoView for /#qN never landed: the charts measure and reflow for the first second after mount, which interrupts it. Home's hash handling now instant-scrolls every frame until the target card sits 96px below the sticky header (matching scroll-mt-24), converging on the final layout; in-app question picks keep their smooth scroll. Found while verifying the menu-drawer question nav: the drawer jump to another page's question depends on this landing reliably.
## December 15, 2026 (11:20pm)

### Hover dim on every chart (Karl)
- Spec: hovering any chart element keeps it at full opacity and drops every
  other element to 0.35, matching the donut tooltip pass from earlier tonight
  (Karl's screenshot ask: "all other non hovered bars have reduced opacity …
  apply this hover interaction spec to all charts").
- Applied to: ServicesBar (per-row cells + hover handlers), PoliceCompare
  (both bars), TaxWaterfall (each step's delta cell). DonutBySource already
  had the interaction.
- Bar labels are left at full strength on purpose: the ask was about bars,
  and crisp numbers stay readable over dimmed bars. Easy to dim them too if
  Karl wants it.
- Build + vitest green (5/5).
## December 16, 2026 (8am)

### WCAG pass, all three waves (Karl: "Go all 3")
Follow-up to the WCAG audit Karl asked for this morning (report:
contrast + labels + panel focus + charts were the gaps). Everything below
is shipped in one pass; build + lint green (7 pre-existing warnings, 0
errors), tests green.

- Wave 1, no-visual-change labels and contrast:
  - `aria-label` on the sidebar search ("Search the questions") and the
    chat input ("Ask about the 2027 budget") - both were placeholder-only.
  - Legend $ amounts and the chat FileText icon slate-400 -> slate-500
    (2.56:1 -> 4.76:1); input placeholders slate-400 -> slate-500.
  - Question-count badge and the drawer's active link: covblue on accent
    (4.32:1, just under the 4.5 floor for 14px bold) -> navy (10.4:1).
- Wave 2, keyboard and panels:
  - Both slide-overs (menu drawer, chat panel) are `inert` when closed, so
    their links are out of the tab order (they used to stay focusable
    off-screen under aria-hidden - WCAG 2.4.3/4.1.2).
  - Open focuses the panel's close button; Escape closes; Tab cycles inside
    the panel; closing hands focus back to the Menu button / chat FAB.
    Menu button gets aria-expanded + aria-controls; panels are
    role="dialog" aria-modal="true" with labels.
  - "Skip to main content" skip link before the header (visible on focus).
  - Per-route document titles via a usePageTitle helper (Charts, About;
    home keeps the base title) - WCAG 2.4.2.
  - Hero headline is now an h1 (was styled spans; home had no h1).
- Wave 3, the green (design call Karl approved):
  - New `--color-covgreen-text: #457a2f` (5.15:1 on white, closest shade to
    the City green that passes 4.5:1). Applied to text-covgreen usages:
    header wordmark, sidebar group labels, sidebar active question number,
    QuestionCard stat emphasis. Bright #61a644 stays for non-text fills
    (progress bar, chevrons, Check icons) per the audit note that they only
    need 3:1 - they sit at 2.98:1, effectively at the line.
- Charts still hover-only with no data alternative (audit finding 04) -
  deliberately deferred, medium effort.
- 320px reflow flags from the audit (hero headline near the right edge,
  chat FAB over card text) still to verify on a real phone.

Commits this section: (see git log). Deploy via GitHub Pages Actions.

## Dec 16, 2026 — Card-level search below 1024px

- Karl asked for a search input above the first question card at the
  breakpoint in his screenshot (menu-button header, no sidebar; that is below
  lg / 1024px, where the sidebar with its search is hidden).
- Home now renders a search input directly above the first question card,
  visible only below lg (at lg+ the sidebar search takes over, so the two
  never show at once). Same look and behavior as the sidebar input (same
  classes, aria-label, left icon, covblue focus ring); typing filters the
  question cards live (title, blurb, and category label match, same rule as
  the sidebar), non-matching cards hide, and an empty state card reads
  "No questions match ..." when nothing matches.
- Filter logic extracted to src/lib/questionSearch.ts and used by both the
  sidebar panel and the card-level search so the match rules cannot drift.
- Build, lint (7 pre-existing warnings, 0 errors) and the 5 data tests green.

## Dec 16, 2026 — Clear (x) button on both search inputs

- Karl's follow-up to the card-level search: when text is in the field, a
  small x button appears on the right of both search inputs (card-level
  below-lg input and the sidebar Questions panel input) and clears the
  search on click. Hidden while the field is empty; padding shifts
  (pr-4 -> pr-10) only while it shows. aria-label "Clear search", hover
  page-bg pill like other small controls.
- Extracted the shared input to src/components/SearchField.tsx (loupe,
  input, clear button) used by both spots; sidebar placeholder unified to
  slate-500 to match.
- Build, lint (7 pre-existing warnings, 0 errors), 5 tests green.

## Dec 16, 2026 — Category tabs below 1024px

- Karl's follow-up to the card-level search: a row of tabs under the input,
  "All" selected by default plus one tab per question category, named
  concisely (one word or less, per Karl). Names: Basics, Sources, Spending,
  Changes, Homeowners, Renters, Business, Journalists, Parents, Students
  (sidebar order).
- Clicking a tab filters the question cards to that category; the filter
  combines with search text (tab + search both apply). "All" restores the
  full list. Tabs render only below lg, under the card-level search; the
  sidebar panel is unchanged for now (Karl: card search only for now).
- Row scrolls horizontally instead of wrapping, selected tab is a filled
  covblue pill, the rest quiet outline pills, aria-pressed on each button.
- filterQuestions gained an optional group parameter; short labels live in
  src/lib/questionSearch.ts (CATEGORY_TABS) so tabs and data stay in sync.
- Build, lint (7 pre-existing warnings, 0 errors), 5 tests green.

## Dec 16, 2026 — Hide the tab row's native scrollbar

- Karl flagged the native horizontal scrollbar (with arrow buttons) showing
  under the category tab pills. Added a no-scrollbar utility to src/index.css
  (scrollbar-width: none, ::-webkit-scrollbar display none) and applied it to
  the tab row wrapper; the row still scrolls by touch, trackpad and drag.
- Build, lint (7 pre-existing warnings, 0 errors), 5 tests green.

## Dec 16, 2026 — Header divider at every width

- Karl noticed the thin vertical divider between the City of Vancouver logo
  and the "2027 Budget Explorer" title disappears below sm (640px): it shipped
  as `hidden sm:block`. Restored it at all widths (h-8 below sm, h-10 at sm+,
  shrink-0 so it never collapses when the header gets tight).
- Build, lint (7 pre-existing warnings, 0 errors), 5 tests green.

## Dec 16, 2026 — Page clipped below ~815px: stat cards refused to shrink

- Karl reported content clipped and "not resizing after a certain breakpoint"
  and asked whether a max-width was stuck. Diagnosis (Playwright sweep at
  700-1200px): document scrollWidth pinned at 808px below 815px viewport.
  Root cause: Q1's operating/capital stat pair goes side-by-side at sm+
  (flex-row, flex-1 children) and flex items keep min-width:auto, so each
  stat card's min-content (~349px) forced the card column to ~766px minimum;
  as a grid item with min-width:auto it then overflowed the viewport, pushing
  the pills row's -mx-4 bleed past the edge too. Note the max-w-3xl (768px)
  cap on the card column below lg is intentional (readability), not the bug.
- Fix: min-w-0 on the questions grid item (pages.tsx) and on the three
  flex-1 stat-card rows in QuestionCard.tsx so content wraps instead of
  forcing width. Verified: scrollWidth == clientWidth at 700/768/820/900/985/
  1023/1024/1080/1200. Build, lint (7 pre-existing warnings, 0 errors),
  5 tests green.

## Dec 16, ~9:50pm PT — Shared search query across breakpoints
- Bug (Karl): typing a no-match query (e.g. "asdf") in the card-level search below lg, then resizing above 1024px, left an awkward "No questions match" with an empty sidebar search.
- Fix: one shared query state, owned by App.tsx. The card-level search (Home), the desktop sidebar panel, and the menu-drawer panel all read/write it. QuestionPanel accepts optional controlled `query`/`onQueryChange` props and falls back to internal state when standalone.
- Verified locally in a real browser: type "asdf" at 900px → "No questions match"; resize to 1200px → sidebar input shows "asdf", count pill 0; clear in sidebar → 46 back; type "water" at 1200px → resize to 900px → card input shows "water", 1 matching card.

### December 16, 2026 (~10:35pm): Council vote date update
On Dec 15 council voted to defer the 2027 budget decision to **January 12, 2027** (per CBC and CityNews, Dec 15-16). Updated every stale reference:
- **Q2** blurb: "Council votes Jan 12, 2027".
- **Q36** ("What happens next?"): blurb, body (slated Dec 15, deferred to Jan 12), and fact row "Jan 12, 2027 (deferred from Dec 15)".
- **Q45** ("How can you have a say?"): blurb, body, fact row, same treatment.
- **Q2 process card** (QuestionCard.tsx): step 2 now says the vote is Jan 12, deferred from Dec 15.
Note: the deferral is from news reporting, not the budget PDF, so these updates carry no page citation.
### December 17, 2026 (~9:45am PT)

Chat: Perplexity-style citation chips (commit pending).

- ChatPanel answer passages now cite with a chip in the Perplexity pattern: favicon + "vancouver.ca" + page number ("p. 12"), still linking straight to that page of the budget PDF.
- Dropped the old bare "p. N" pill and the FileText icon that opened each passage; the chip now carries the source identity.
- Each passage cites exactly one page, so there is no "+N" case in the data; the page number rides in the chip instead.
- tsc + build clean.

### December 17, 2026 (~1:30pm PT)

**Chat: bot icon + intro/disclaimer script (unofficial, adapted from the City's chatbot copy)**
- Swapped the chat header and empty-state icons from favicon.svg to a new bot icon (public/bot-icon.png, 200x200).
- First open of the panel seeds an assistant intro message: greeting, beta/testing-phase note, feedback thumbs nudge, "do not share personal info" line.
- Collapsible "Hide disclaimers" section (ChevronDown/Right, default expanded) with three bullets: publicly available documents only / informational not professional advice / interactions logged and monitored. Links to vancouver.ca Terms of Use.
- First line adapted to "2027 Budget Explorer chat bot" (not "City of Vancouver's chatbot") so the unofficial site doesn't claim City identity; rest of the script verbatim.
- Starter buttons ("How can I help you today?") now render under the intro until the first real answer.

## Dec 17, ~1:40pm PT — Chat restyle: plain streamed bot replies, grey user bubbles
- Karl's asks: understand why the bot replies with cards; make it more conversational; stream reply text without a bubble; restyle user messages to match the grey bubble style the bot used.
- Why cards (design note): phase 1 chat has no language model. Each reply is a retrieval result: the strongest match shown as the explainer Question card (tap to open the full answer) plus the raw budget-document passages that matched, each with a page chip. Nothing is generated, so nothing can be paraphrased conversationally yet.
- Shipped in ChatPanel.tsx:
  - User bubbles: navy filled -> the same grey (bg-page, slate-700 text) the bot bubbles used; shape and right tail unchanged.
  - Bot passages: grey boxes removed; each passage now renders as plain text with a typewriter reveal (fast, ~0.5-1.6s per passage, staggered 350ms), its vancouver.ca page chip appears when the text finishes. prefers-reduced-motion renders instantly (no animation).
  - Intro message and the failure line: bubbles removed, plain text like other bot replies. Q&A card, thumbs feedback, loading dots unchanged.
  - Lint 0 errors; tests 5/5.
- Not yet done (Karl's call): making the reply itself conversational (lead with the curated answer sentence, demote raw passages to a sources line) needs either template phrasing now or the phase 2 LLM from RAG_CHAT_PLAN.md; real token streaming also arrives with phase 2.

## Dec 17, ~1:55pm PT - Chat honesty fixes (Karl)
- Karl audited the chat intro/disclaimers and asked to make them accurate. Code audit confirmed there is no logging of any kind: no analytics, no backend; the only network calls are the static RAG index fetches, and the thumbs buttons only update local React state. So the old copy overclaimed.
- IntroMessage rewritten: explains how the bot works (searches the 363-page Proposed 2027 Budget PDF plus the 46 on-site Q&As, cites exact pages, only knows what's in those documents), keeps a short beta note, drops the false "still learning from your feedback / submit feedback after each response" line.
- Disclaimer bullets: the false "Interactions are logged and monitored to improve service quality" replaced with "Interactions are not logged, stored, or monitored. Your chat stays in this browser and is gone when you close the panel." Terms of Use link removed.
- Chat FAB: shadow-lg replaced with a plain 1px border (border-slate-200 = var(--color-slate-200)) per Karl.
- Known leftover: the per-passage thumbs buttons still render but do nothing beyond local highlight (no data goes anywhere). Left in place pending Karl's call: remove, or keep for phase 2.
- Commit: chat-honesty fixes in ChatPanel.tsx. Build/lint/tests green.

## Dec 17, ~1:55pm PT - FAB gets a "Chat with us" label (Karl's mockup)
- FAB reshaped per Karl's mockup (pasted-image-4): circle -> rounded rectangle (rounded-xl, h-52px, px-5), MessageCircleMore icon (chat bubble with dots) left, "Chat with us" text-[15px] font-semibold right of it; navy bg, white text, 1px slate-200 border kept from the earlier ask, hover scale + covblue kept.
- aria-label updated to "Chat with us"; focus trap still targets fabRef so focus returns here on panel close.
- Commit: FAB label. Build/lint/tests green.

## Dec 17, ~2:05pm PT - Phase 2 chat: LLM answers via Cloudflare Worker (code side)
- Karl picked: Flash-Lite, grounded-only answers, embedding-based follow-up suggestions now, fallback to retrieval-only on quota hit with retrieval replies as text-only (no cards), per-IP throttle yes, last-3-turns memory, thumbs stay for looks. No spend anywhere (free Gemini tier, free Workers plan).
- worker/worker.js: paste-ready Cloudflare Worker (no build step). CORS allow-list (karls.design + localhost), per-IP in-memory sliding window 10/min, system prompt enforces grounded-only answers with (p. N) cites and 3-6 plain sentences, Gemini streamGenerateContent?alt=sse re-emitted as a plain token stream, 429/403 -> {error:"quota"}, missing key -> not_configured. MODEL var defaults gemini-3.5-flash-lite; GEMINI_API_KEY is a dashboard Secret. Logs and stores nothing. worker/README.md has the dashboard steps (Start with Hello World! -> paste -> add secret -> deploy).
- src/lib/askLlm.ts: CHAT_WORKER_URL constant, empty until Karl sends the workers.dev URL; askLlmStream posts question + last 6 history entries + top 5 passages and streams chunks. Empty URL / quota / any failure -> retrieval fallback.
- src/lib/rag.ts: askWithSuggestions(query) - one embedding pass returns the RagAnswer plus the 3 nearest Q&A chunks (excluding the answered one) as follow-up suggestions.
- ChatPanel: submit() retrieves first, then (once CHAT_WORKER_URL is set) streams the LLM answer into a plain paragraph with a live caret ("Writing the answer..." until first token), then shows the source line with page chips, thumbs, and Perplexity-style suggestions (lucide CornerDownRight, click sends the question). Retrieval fallback: same passages-as-plain-text typewriter without the Q&A card, optional apologetic notice on quota ("That's my limit on AI-written answers for now; the free allowance refills on its own. Here's the document directly:"). History: last 3 turns ({role,text}).
- Honesty copy updated with the new flow: intro gains "My written answers are drafted with AI from those same pages."; privacy bullet now says questions are sent to Google's Gemini API to draft answers and the site logs nothing. Flagged to Karl for wording.
- Build/tsc/lint/tests green. Frontend deploys with retrieval-only behavior until the worker URL is wired in (one-line constant flip + push).

## Dec 17, ~2:35pm PT - Phase 2 live: worker wired in
- Karl deployed the Cloudflare worker (renamed 2027-vancouver-budget-chat) and fixed the secret setup: GEMINI_API_KEY had first been saved to Previews only (dashboard default flipped the environment checkboxes), which is why the worker answered not_configured. After deleting the Previews copy and adding it to Production, direct POST test streamed a correct grounded answer citing (p. 292).
- CHAT_WORKER_URL set to https://2027-vancouver-budget-chat.karl-yitian-li.workers.dev/ in src/lib/askLlm.ts; tsc/build/lint/tests green. Deploy goes out with real LLM answers (streamed, grounded-only, page cites), suggestions, and the quota fallback path.

## Dec 17, ~2:40pm PT - Chat starters + intro polish (Karl's asks)
- Starter suggestion icons all switched to the CornerDownRight curved arrow (matching the post-answer follow-up rows); Scale/Home/Percent/Building2 imports removed.
- Extra space added above the "I'm in beta" paragraph in the intro (mt-2 on the second <p>; the two paragraphs previously rendered flush).
- tsc/build/lint/tests green. Deploy out on push.

## Dec 17, ~2:50pm PT - Answer accuracy: vetted card leads the AI context + evals
- Fix for the wrong-headline problem (police question answered from a revenue passage): the retrieval's matched Q&A card is now prepended to the LLM context in ChatPanel (curated answer + blurb as key figures, real cite page), so fact-checked numbers pin the answer. Page chips include the card's page.
- evals/retrieval-eval.mjs (npm run eval:retrieval): free, offline, deterministic. Embeds all 46 canonical titles + 18 paraphrases (evals/cases.json) with the same MiniLM model and checks top-1/top-3 curated-QA hits. Baseline: 59/64 top-1 exact, 61/64 in top-3; misses are mostly near-duplicate variants (student/renter wording of the same question), e.g. "Does the City fund schools?" hit the student variant #42 instead of #37.
- evals/llm-eval.mjs (npm run eval:llm): end-to-end against the deployed worker; mirrors the client path (top passages + card) and checks the streamed answer contains the expected facts (evals/llm-cases.json, 5 cases). Costs ~1 worker call per case; keep the list small. After the card fix: 5/5 (the capital-budget case previously omitted the $933M headline; fixed by adding the blurb as explicit key figures in the card context).
- No worker changes needed (prompt unchanged); tsc/build/lint/tests green.

## Dec 17, ~3:00pm PT - README refresh + security audit
- README was stale (said 45 Q&As / nine groups, no chat): now 46 Q&As / ten groups, added chat + worker/README + evals pointers, and "Planned home" replaced with the live URL.
- Security audit (Dec 17): scanned all 56 commits for real key formats (AIza…, sk-…, GitHub/AWS tokens, private keys) — zero hits; no .env/credential/pem files tracked; Gemini key lives only as a Cloudflare Worker secret (env.GEMINI_API_KEY); live site bundle and index.html scanned for embedded keys — none. Worker CORS allowlisted to karls.design + localhost, POST-only, per-IP throttle with 429 → {error:"quota"|"rate_limited"} fallback path.

## Dec 17, ~3:05pm PT - Repo hygiene: removed stray image exports
- Deleted 15 unreferenced files (~2.3 MB): the Dec 14 Figma exports and favicon iterations at the repo root (f17-hdr/hero/top, fav-check-16/big, frame13-53, frame17-871/1813, logo/lotus/lotus2-preview, mockup-home.png/svg), the unused duplicate cov-logo.svg at the root (SiteHeader imports @/assets/cov-logo.svg), and public/icon-512.png (no webmanifest references it; favicon.ico/svg + apple-touch-icon cover the icon needs).
- Verified each by reference scan (code, index.html, md) before deleting; all remain recoverable in git history.
- Kept: favicon.ico/favicon.svg/apple-touch-icon.png, public/bot-icon.png (chat FAB), src/assets/cov-logo.svg (header) and src/assets/vancouver-skyline.jpg (hero).

## Dec 17, ~3:10pm PT - Chat chips cite printed pages; header/beta polish
- Chip bug root cause: chunks.json stores PHYSICAL pdf pages (printed p. 12 = physical 16), so chat chips labelled and opened 4 pages past the cited content (pdfUrlForPage then added the +4 offset on top). Fixed in src/lib/rag.ts: page-chunk passages now convert physical -> printed (item.page - PDF_PAGE_OFFSET) at read time, so chips, the worker prompt, and Gemini's (p. N) citations all speak printed pages and every chip opens the right physical page. Verified against the PDF itself with pypdf (footers: physical 16 = printed 12, physical 292 = printed 288; offset 4 holds throughout).
- evals/llm-eval.mjs mirrors the same conversion (still 5/5).
- UI: source chip icon now the flower-only bot icon (bot-icon.png) instead of the full City of Vancouver logo favicon; chat header drops the "Ask the 2027 budget document" subtitle; both bot avatars lose the drop shadow and gain a 1px border-slate-200; disclaimers collapsed by default (toggle now reads "Show disclaimers").
- tsc/build/lint/tests green (5 passed). Deploy out on push.

## Dec 17, ~3:20pm PT - Fo-style typing indicator in chat
- Chat status rows now show three pulsing dots (staggered opacity/scale keyframes, .typing-dot animation in index.css) instead of the single static dot, with the label cycling every 1.4s: retrieval wait cycles "Thinking..." -> "Let me check...", LLM wait cycles "Finding the answer..." -> "Writing the answer...". Replaces "Searching the budget..." and "Writing the answer...". role="status" on the row so screen readers announce it.
- tsc/tests/build green. Deploy out on push.

## Dec 17, ~3:40pm PT (Karl) — Typing dots: bounce wave instead of pulse
- ChatPanel typing indicator dots now bounce up and down in sequence (a wave travels across them, iMessage-style) instead of pulsing in place. Keyframes: translateY 0 -> -4px at 30%, opacity 0.4 -> 1, 0.9s ease-in-out infinite; stagger tightened 180ms -> 150ms; dots row gets items-center so they bounce around the centerline.

## Dec 18, ~3:10pm PT - GA4 analytics tag
- Added the Google tag (gtag.js) snippet for G-V860QR9DCR right after <head> in index.html, matching the tag already live on the rest of karls.design, so visits to /2027-vancouver-budget/ now count in the same GA4 property and show in Reports > Realtime. Deploys out on push via the Pages action.
