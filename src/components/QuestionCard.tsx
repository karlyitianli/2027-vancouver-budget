import type { ReactNode } from "react";
import { Check } from "lucide-react";
import {
  PDF_URL,
  pdfUrlForPage,
  questions,
  revenueSources,
  taxSteps,
  totals,
  whatIsNew,
  type Question,
} from "@/data/budget";
import { DonutBySource, PoliceCompare, ServicesBar, TaxWaterfall } from "./charts";

function StatCard({
  label,
  value,
  note,
  accent,
}: {
  label: string;
  value: string;
  note: string;
  accent: string;
}) {
  return (
    <div className="min-w-0 flex-1 rounded-lg bg-page p-4" style={{ borderTop: `3px solid ${accent}` }}>
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-1 text-3xl font-extrabold text-navy">{value}</div>
      <div className="mt-1 text-xs text-slate-500">{note}</div>
    </div>
  );
}

function SourceLine({ cites }: { cites: Question["cites"] }) {
  const firstPage = (page: string) => {
    const m = page.match(/\d+/);
    return m ? Number(m[0]) : null;
  };
  return (
    <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
      Source: {cites[0]?.label}{" "}
      {cites.map((c, i) => {
        const n = firstPage(c.page);
        return (
        <span key={`${c.page}-${i}`}>
          {i > 0 && <span className="text-slate-300"> · </span>}
          <a
            href={n ? pdfUrlForPage(n) : PDF_URL}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-covblue hover:underline"
          >
            {c.page}
          </a>
        </span>
        );
      })}
    </p>
  );
}

function Overview() {
  const t = totals;
  const opPct = 100;
  const capPct = Math.round((t.capital.amount / t.operating.amount) * 100);
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <StatCard label={t.operating.label} value={t.operating.display} note="Runs the City's services day to day" accent="#0074c8" />
        <StatCard label={t.capital.label} value={t.capital.display} note="2027 Annual Capital Expenditure Budget" accent="#61a644" />
      </div>
      <div className="space-y-2 text-xs text-slate-500">
        <div>
          <div className="h-6 rounded bg-navy" style={{ width: `${opPct}%` }} />
          <div className="mt-1">Operating · $2.57B</div>
        </div>
        <div>
          <div className="h-6 rounded bg-covgreen" style={{ width: `${capPct}%` }} />
          <div className="mt-1">Capital · $933M</div>
        </div>
      </div>
    </div>
  );
}

function Process() {
  const steps = [
    {
      n: 1,
      title: "Staff propose",
      text: "City staff draft the budget and release it for Council and public review (released Dec 3, 2026).",
    },
    {
      n: 2,
      title: "Council decides",
      text: "On January 12, 2027, Vancouver City Council votes on the proposed operating budget (deferred from December 15, 2026). The budget is subject to Council consideration and approval.",
    },
  ];
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {steps.map((s) => (
        <div key={s.n} className="flex-1 rounded-lg bg-page p-4">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
            {s.n}
          </div>
          <div className="mt-2 font-bold text-navy">{s.title}</div>
          <div className="mt-1 text-sm text-slate-600">{s.text}</div>
        </div>
      ))}
    </div>
  );
}

function RateRow({ label, value, note, emphasis }: { label: string; value: string; note?: string; emphasis?: boolean }) {
  return (
    <div
      className={`flex flex-col items-start gap-0.5 rounded-lg px-3 py-2 sm:flex-row sm:items-baseline sm:justify-between ${
        emphasis ? "bg-accent" : ""
      }`}
    >
      <div className="text-sm text-slate-700">
        {label}
        {note ? <span className="ml-2 text-xs text-slate-400">{note}</span> : null}
      </div>
      <div className={`text-lg font-extrabold ${emphasis ? "text-covgreen-text" : "text-navy"}`}>{value}</div>
    </div>
  );
}

function Rates({ q }: { q: Question }) {
  if (q.id === "q4") {
    return (
      <div className="space-y-3">
        <div className="text-4xl font-extrabold text-navy">10.5%</div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="min-w-0 flex-1 rounded-lg bg-page p-4" style={{ borderTop: "3px solid #0074c8" }}>
            <div className="text-2xl font-extrabold text-navy">8.5%</div>
            <div className="mt-1 text-sm text-slate-600">Maintain services, cover cost pressures, advance Council priorities</div>
          </div>
          <div className="min-w-0 flex-1 rounded-lg bg-page p-4" style={{ borderTop: "3px solid #61a644" }}>
            <div className="text-2xl font-extrabold text-navy">2.0%</div>
            <div className="mt-1 text-sm text-slate-600">Infrastructure Levy for renewing aging infrastructure</div>
          </div>
        </div>
        <div className="text-xs text-slate-500">
          Median single-family home: $4,042 to $4,466 City property taxes, up $424 a year.
        </div>
      </div>
    );
  }
  if (q.id === "q5") {
    return (
      <div className="space-y-1">
        <RateRow label="Water" value="3.3%" note="blended metered and flat rate" />
        <RateRow label="Sewer" value="6.0%" />
        <RateRow label="Solid waste" value="5.1%" />
        <RateRow label="Combined utility fees" value="4.9%" emphasis />
        <div className="mt-2 text-xs text-slate-500">Also proposed: Neighbourhood Energy Utility 3.2%, most user fees 5.0%.</div>
        <div className="text-xs text-slate-500">
          Median single-family home: $2,540 to $2,665 utility fees, up $125 a year.
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      <div className="text-4xl font-extrabold text-navy">+8.3%</div>
      <div className="text-sm text-slate-600">
        Median single-family home, combined municipal property tax and utility fees, 2027 vs 2026.
      </div>
      <div className="text-xs text-slate-500">$6,582 to $7,131 a year, up $549.</div>
    </div>
  );
}

function Facts({ q }: { q: Question }) {
  return (
    <div className="space-y-1">
      {(q.rows ?? []).map((r) => (
        <RateRow
          key={r.label}
          label={r.label}
          value={r.value}
          note={r.note}
          emphasis={r.emphasis}
        />
      ))}
    </div>
  );
}

function Checks({ q }: { q: Question }) {
  return (
    <ul className="space-y-2">
      {(q.checks ?? []).map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-covgreen" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Services() {
  return <ServicesBar />;
}

function Police() {
  return <PoliceCompare />;
}

function Capital() {
  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <StatCard label="2027 capital budget" value="$933M" note="Annual Capital Expenditure Budget" accent="#61a644" />
        <StatCard label="2027-2030 Capital Plan" value="$3.5B" note="Four-year plan approved July 2026" accent="#0074c8" />
      </div>
      <div className="flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-accent px-3 py-1 font-semibold text-navy">About 22% of the plan advances in 2027</span>
        <span className="rounded-full bg-accent px-3 py-1 font-semibold text-navy">$783M in new multi-year project budgets</span>
        <span className="rounded-full bg-accent px-3 py-1 font-semibold text-navy">$1.3B of prior projects continuing</span>
      </div>
    </div>
  );
}

function Waterfall() {
  return <TaxWaterfall />;
}

function New() {
  return (
    <ul className="space-y-2">
      {whatIsNew.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-covgreen" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Variant({ q }: { q: Question }) {
  const map: Record<Question["variant"], () => ReactNode> = {
    overview: Overview,
    process: Process,
    donut: DonutBySource,
    rates: () => <Rates q={q} />,
    services: Services,
    police: Police,
    capital: Capital,
    waterfall: Waterfall,
    new: New,
    facts: () => <Facts q={q} />,
    checks: () => <Checks q={q} />,
  };
  const Render = map[q.variant];
  return <Render />;
}

export function QuestionCard({ q }: { q: Question }) {
  return (
    <article
      id={q.id}
      className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
    >
      <div className="flex items-baseline justify-between">
        <div className="text-xs font-bold uppercase tracking-wider text-covgreen">
          {q.groupLabel}
        </div>
        <div className="text-xs text-slate-400">Question {q.num} of {questions.length}</div>
      </div>
      <h2 className="mt-2 text-xl font-extrabold text-navy sm:text-2xl">{q.title}</h2>
      {q.body.map((p) => (
        <p key={p.slice(0, 24)} className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
          {p}
        </p>
      ))}
      <div className="mt-5">
        <Variant q={q} />
      </div>
      <SourceLine cites={q.cites} />
    </article>
  );
}

export { revenueSources, taxSteps };
