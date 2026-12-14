import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { police, revenueSources, serviceSpend2027, taxSteps } from "@/data/budget";

const NAVY = "#1e366c";
const BLUE = "#0074c8";
const GREEN = "#61a644";
const SLICE_COLORS = [
  NAVY, BLUE, GREEN, "#7aa6c2", "#9db2c8", "#b9c6d4", "#c9d3dd", "#d6dde4", "#e0e6ec", "#e8edf2",
];

export function DonutBySource() {
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row">
      <ResponsiveContainer width="100%" height={280} className="max-w-[340px]">
        <PieChart>
          <Pie
            data={revenueSources}
            dataKey="pct"
            nameKey="label"
            innerRadius={70}
            outerRadius={110}
            paddingAngle={1}
            strokeWidth={0}
          >
            {revenueSources.map((r, i) => (
              <Cell key={r.label} fill={SLICE_COLORS[i % SLICE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value: unknown, name: unknown) => [`${String(value)}%`, String(name)] as [string, string]} />
        </PieChart>
      </ResponsiveContainer>
      <ul className="w-full space-y-1.5 text-sm">
        {revenueSources.slice(0, 6).map((r, i) => (
          <li key={r.label} className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3 shrink-0 rounded-sm"
              style={{ backgroundColor: SLICE_COLORS[i % SLICE_COLORS.length] }}
            />
            <span className="flex-1 text-slate-700">{r.label}</span>
            <span className="font-semibold text-navy">{r.pct}%</span>
            <span className="w-16 text-right text-xs text-slate-400">${r.amount}M</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServicesBar() {
  const top = serviceSpend2027.slice(0, 10);
  return (
    <ResponsiveContainer width="100%" height={380}>
      <BarChart data={top} layout="vertical" margin={{ left: 8, right: 56 }}>
        <CartesianGrid horizontal={false} stroke="#eef2f7" />
        <XAxis type="number" hide domain={[0, 620]} />
        <YAxis
          type="category"
          dataKey="label"
          width={215}
          tick={{ fontSize: 12, fill: "#334155" }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip formatter={(value: unknown) => [`$${String(value)}M`, "2027 proposed"] as [string, string]} />
        <Bar dataKey="amount" fill={NAVY} barSize={16} radius={[0, 4, 4, 0]}>
          {top.map((s) =>
            s.label === "Police Services" ? <Cell key={s.label} fill={BLUE} /> : null,
          )}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function PoliceCompare() {
  const data = [
    { label: "2026 restated", amount: police.y2026 },
    { label: "2027 proposed", amount: police.y2027 },
  ];
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end">
      <ResponsiveContainer width="100%" height={240} className="max-w-[360px]">
        <BarChart data={data} margin={{ top: 24, left: 0, right: 0 }}>
          <XAxis
            dataKey="label"
            tick={{ fontSize: 12, fill: "#334155" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis hide domain={[0, 640]} />
          <Tooltip formatter={(value: unknown) => [`$${String(value)}M`, "Police Services"] as [string, string]} />
          <Bar dataKey="amount" barSize={64} radius={[6, 6, 0, 0]}>
            <Cell fill="#9db2c8" />
            <Cell fill={NAVY} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="rounded-lg bg-accent px-4 py-3 text-sm">
        <span className="font-bold text-navy">+${police.change}M</span>{" "}
        <span className="text-slate-600">(+{police.pct}%) over 2026</span>
      </div>
    </div>
  );
}

export function TaxWaterfall() {
  // Waterfall via stacked bars: a transparent base lifts each delta bar.
  let running = 0;
  const data = taxSteps.map((s) => {
    if (s.kind === "start") {
      running = s.value;
      return { label: s.label, base: 0, delta: s.value, kind: s.kind };
    }
    if (s.kind === "total") {
      const prev = running;
      running = s.value;
      return { label: s.label, base: 0, delta: s.value, kind: s.kind, from: prev };
    }
    const base = s.value < 0 ? running + s.value : running;
    running += s.value;
    return { label: s.label, base, delta: Math.abs(s.value), kind: s.kind };
  });
  return (
    <ResponsiveContainer width="100%" height={340}>
      <BarChart data={data} margin={{ top: 24, left: 0, right: 8 }}>
        <XAxis
          dataKey="label"
          tick={{ fontSize: 10, fill: "#334155" }}
          interval={0}
          tickLine={false}
          axisLine={{ stroke: "#e2e8f0" }}
          tickFormatter={(l: string) => l.replace(" ", "\u00a0")}
        />
        <YAxis
          type="number"
          domain={[0, 12]}
          tick={{ fontSize: 11, fill: "#64748b" }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v: number) => `${v}%`}
          width={40}
        />
        <Tooltip
          formatter={(
            _value: unknown,
            _name: unknown,
            item: { payload?: { kind?: string; delta?: number } },
          ) => {
            const p = item.payload ?? {};
            if (p.kind === "total") return [`${p.delta}%`, "Cumulative"] as [string, string];
            return [`${p.delta}%`, "Step"] as [string, string];
          }}
        />
        <Bar dataKey="base" stackId="w" fill="transparent" />
        <Bar dataKey="delta" stackId="w" barSize={40} radius={[3, 3, 0, 0]}>
          {data.map((d, i) => (
            <Cell
              key={i}
              fill={
                d.kind === "total" ? NAVY : d.kind === "down" ? GREEN : BLUE
              }
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
