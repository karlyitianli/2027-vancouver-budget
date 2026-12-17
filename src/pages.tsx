import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import { SearchField } from "@/components/SearchField";
import QuestionSidebar from "@/components/QuestionSidebar";
import { QuestionCard } from "@/components/QuestionCard";
import { DonutBySource, PoliceCompare, ServicesBar, TaxWaterfall } from "@/components/charts";
import { PDF_URL, questions, type Question } from "@/data/budget";
import { CATEGORY_TABS, filterQuestions, isSearching } from "@/lib/questionSearch";

// Per-route document titles (WCAG 2.4.2): the SPA previously shipped one
// shared title for every route.
function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} · 2027 Vancouver Budget Explorer`
      : "2027 - Vancouver Budget Explorer";
  }, [title]);
}

// Pill styling for the card-level category tabs: the selected tab is filled
// covblue, the rest are quiet outline pills.
const catTabClass = (selected: boolean) =>
  `shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-covblue/40 ${
    selected
      ? "border-covblue bg-covblue text-white"
      : "border-slate-200 bg-white text-slate-600 hover:border-covblue hover:text-covblue"
  }`;

export function Home({
  query,
  onQueryChange,
}: {
  query: string;
  onQueryChange: (q: string) => void;
}) {
  usePageTitle();
  const [active, setActive] = useState(questions[0]?.id ?? "q1");
  // The query here is shared with the sidebar's search (App owns the state,
  // Karl, Dec 16): below lg / 1024px this card-level search is the only
  // visible input, above lg the sidebar's takes over, and the query survives
  // resizing across the breakpoint instead of leaving an empty sidebar over
  // a "no questions match" column.
  // Category tabs under the card-level search (Karl, Dec 16): "All" by
  // default, then one tab per question category. Picking a tab narrows the
  // cards to that category on top of any search text.
  const [activeCat, setActiveCat] = useState("all");
  const visibleQuestions = filterQuestions(query, activeCat);
  const searchingCards = isSearching(query);

  // Deep links like /#q14 (shared links, and question picks from the menu on
  // other pages) land on that question. The charts measure themselves for the
  // first second after mount, which kept interrupting a one-shot smooth
  // scroll, so this corrects with instant scrolls every frame until the card
  // sits in place (about 96px below the sticky header, matching
  // scroll-mt-24), then stops.
  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    let frames = 0;
    const tick = () => {
      const el = document.getElementById(id);
      if (!el) {
        if (++frames < 60) requestAnimationFrame(tick);
        return;
      }
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      if (Math.abs(window.scrollY - top) > 4) {
        window.scrollTo({ top, behavior: "auto" });
        if (++frames < 120) requestAnimationFrame(tick);
      }
    };
    tick();
    return () => {
      frames = 999;
    };
  }, []);
  const select = (q: Question) => {
    setActive(q.id);
    document.getElementById(q.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <>
      <Hero />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[340px_1fr]">
        <QuestionSidebar active={active} onSelect={select} query={query} onQueryChange={onQueryChange} />
        <div className="mx-auto w-full max-w-3xl min-w-0 space-y-6 lg:mx-0 lg:max-w-none">
          <SearchField
            value={query}
            onChange={onQueryChange}
            className="lg:hidden"
          />
          <div
            className="-mx-4 mt-3 overflow-x-auto px-4 pb-1 no-scrollbar lg:hidden"
            aria-label="Filter questions by category"
          >
            <div className="flex w-max gap-2">
              <button
                type="button"
                aria-pressed={activeCat === "all"}
                onClick={() => setActiveCat("all")}
                className={catTabClass(activeCat === "all")}
              >
                All
              </button>
              {CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={activeCat === tab.id}
                  onClick={() => setActiveCat(tab.id)}
                  className={catTabClass(activeCat === tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          {visibleQuestions.map((q) => (
            <QuestionCard key={q.id} q={q} />
          ))}
          {searchingCards && visibleQuestions.length === 0 && (
            <p className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-500">
              No questions match &ldquo;{query.trim()}&rdquo;.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

function ChartCard({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
      <h2 className="text-lg font-extrabold text-navy">{title}</h2>
      <p className="mt-1 max-w-2xl text-sm text-slate-600">{note}</p>
      <div className="mt-4">{children}</div>
      <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
        Source:{" "}
        <a href={PDF_URL} target="_blank" rel="noreferrer" className="font-medium text-covblue hover:underline">
          Proposed 2027 Budget, City of Vancouver
        </a>
      </p>
    </div>
  );
}

export function Charts() {
  usePageTitle("Charts");
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold text-navy">Charts</h1>
      <ChartCard title="Where the money comes from" note="Share of 2027 operating revenue by source.">
        <DonutBySource />
      </ChartCard>
      <ChartCard title="Spending by service area" note="2027 proposed operating expenditures and transfers, largest first. Police Services is highlighted.">
        <ServicesBar />
      </ChartCard>
      <ChartCard title="Police budget, 2026 vs 2027" note={`$${policeDelta()}M increase proposed for 2027.`}>
        <PoliceCompare />
      </ChartCard>
      <ChartCard title="How the 10.5% tax increase is built" note="Cost pressures, offsets and Council choices, from the operating budget highlights.">
        <TaxWaterfall />
      </ChartCard>
    </div>
  );
}

function policeDelta() {
  return 33;
}

export function About() {
  usePageTitle("About");
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold text-navy">About</h1>
      <p className="text-sm leading-relaxed text-slate-600">
        This is an independent, open-source explainer built to make the City of Vancouver's Proposed 2027 Budget easier to read. It is not affiliated with or endorsed by the City of Vancouver.
      </p>
      <p className="text-sm leading-relaxed text-slate-600">
        Built with Vite, React, Tailwind CSS, shadcn/ui and Recharts. Source code:{" "}
        <a
          href="https://github.com/karlyitianli/2027-vancouver-budget"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-covblue hover:underline"
        >
          github.com/karlyitianli/2027-vancouver-budget
        </a>
        .
      </p>
    </div>
  );
}
