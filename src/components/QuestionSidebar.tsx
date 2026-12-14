import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { GROUPS, questions, type Question } from "@/data/budget";

export default function QuestionSidebar({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (q: Question) => void;
}) {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return questions;
    return questions.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.blurb.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <aside className="self-start lg:sticky lg:top-6">
      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions"
          className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-covblue focus:outline-none focus:ring-2 focus:ring-covblue/20"
        />
      </div>
      <nav className="space-y-5">
        {GROUPS.map((g) => {
          const items = visible.filter((q) => q.group === g.id);
          if (items.length === 0) return null;
          return (
            <div key={g.id}>
              <div className="text-xs font-bold uppercase tracking-wider text-covgreen">
                {g.label}
              </div>
              <div className="mt-1.5 mb-3 h-0.5 w-8 bg-covgreen" />
              <ul className="space-y-1">
                {items.map((q) => (
                  <li key={q.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(q)}
                      className={`w-full rounded-lg px-3 py-2 text-left transition-colors ${
                        active === q.id ? "bg-accent" : "hover:bg-white"
                      }`}
                    >
                      <div className={`text-sm font-bold ${active === q.id ? "text-navy" : "text-covblue"}`}>
                        {q.title}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">{q.blurb}</div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
        {visible.length === 0 && (
          <p className="text-sm text-slate-500">No questions match “{query}”.</p>
        )}
      </nav>
    </aside>
  );
}
