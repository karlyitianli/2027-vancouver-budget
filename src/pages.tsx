import { useState } from "react";
import Hero from "@/components/Hero";
import QuestionSidebar from "@/components/QuestionSidebar";
import { QuestionCard } from "@/components/QuestionCard";
import { DonutBySource, PoliceCompare, ServicesBar, TaxWaterfall } from "@/components/charts";
import { BUDGET_PAGE_URL, PDF_URL, questions, type Question } from "@/data/budget";

export function Home() {
  const [active, setActive] = useState(questions[0]?.id ?? "q1");
  const select = (q: Question) => {
    setActive(q.id);
    document.getElementById(q.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <>
      <Hero />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[340px_1fr]">
        <QuestionSidebar active={active} onSelect={select} />
        <div className="mx-auto w-full max-w-3xl space-y-6 lg:mx-0 lg:max-w-none">
          {questions.map((q) => (
            <QuestionCard key={q.id} q={q} />
          ))}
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

export function DataSources() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold text-navy">Data sources</h1>
      <p className="text-sm leading-relaxed text-slate-600">
        Every number on this site comes from the City of Vancouver's{" "}
        <a href={PDF_URL} target="_blank" rel="noreferrer" className="font-medium text-covblue hover:underline">
          Proposed 2027 Budget
        </a>{" "}
        (363-page PDF). Page citations use the printed page numbers shown in the document footer.
      </p>
      <p className="text-sm leading-relaxed text-slate-600">
        Rate and tax figures were taken from the budget's own summary tables: the taxes and fees overview (p. 6), the capital budget highlights (p. 7), the operating budget highlights (pp. 10-11), the operating budget summary table (p. 12), the operating budget introduction (p. 48) and the revenue source breakdown (pp. 49-50).
      </p>
      <p className="text-sm leading-relaxed text-slate-600">
        The City also publishes budget information on its{" "}
        <a href={BUDGET_PAGE_URL} target="_blank" rel="noreferrer" className="font-medium text-covblue hover:underline">
          budget page
        </a>
        . Data integrity checks (revenue shares summing to 100%, category totals, waterfall arithmetic) run in the site's test suite.
      </p>
    </div>
  );
}

export function About() {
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
