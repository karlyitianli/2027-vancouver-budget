import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { GROUPS, questions, type Question } from "@/data/budget";

// Card-wrapped panel per Figma frame 13-53: "Questions" heading with a count
// pill, right-aligned search icon, numbered questions, green group headings.
// Categories are collapsible via caret toggles (Karl, Dec 14).
// The panel renders twice: in the desktop grid aside (hidden below lg) and
// inside the mobile hamburger menu in SiteHeader (Karl picked the hamburger,
// Dec 15). Tap targets were bumped for touch on the small screen.
export function QuestionPanel({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (q: Question) => void;
}) {
  const [query, setQuery] = useState("");
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  const searching = query.trim().length > 0;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return questions;
    return questions.filter((item) => {
      const g = GROUPS.find((gr) => gr.id === item.group);
      return (
        item.title.toLowerCase().includes(q) ||
        item.blurb.toLowerCase().includes(q) ||
        (g ? g.label.toLowerCase().includes(q) : false)
      );
    });
  }, [query]);

  const toggle = (id: string) => setClosed((c) => ({ ...c, [id]: !c[id] }));

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-extrabold text-navy">Questions</h2>
        <span className="rounded-full bg-accent px-3 py-1 text-sm font-bold text-navy">
          {visible.length}
        </span>
      </div>
      <div className="relative mt-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search the questions"
          placeholder="Search the questions..."
          className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-covblue focus:outline-none focus:ring-2 focus:ring-covblue/20"
        />
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-covblue" />
      </div>
      <nav className="mt-5 space-y-4">
        {GROUPS.map((g) => {
          const items = visible.filter((q) => q.group === g.id);
          if (items.length === 0) return null;
          const open = searching || !closed[g.id];
          return (
            <div key={g.id}>
              <button
                type="button"
                onClick={() => toggle(g.id)}
                aria-expanded={open}
                className="-mx-3 flex w-[calc(100%+1.5rem)] cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors hover:bg-page"
              >
                <span>
                  <span className="text-xs font-bold uppercase tracking-wider text-covgreen-text">
                    {g.label}
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-covgreen transition-transform ${
                    open ? "" : "-rotate-90"
                  }`}
                />
              </button>
              {open && (
                <ul className="mt-2 space-y-1">
                  {items.map((q) => {
                    const isActive = active === q.id;
                    return (
                      <li key={q.id}>
                        <button
                          type="button"
                          onClick={() => onSelect(q)}
                          className={`flex w-full cursor-pointer items-start gap-2 rounded-lg px-3 py-2.5 text-left transition-colors ${
                            isActive ? "bg-accent" : "hover:bg-page"
                          }`}
                        >
                          <span
                            className={`text-sm font-bold ${
                              isActive ? "text-covgreen-text" : "text-covblue"
                            }`}
                          >
                            {q.num}.
                          </span>
                          <span className="min-w-0">
                            <span
                              className={`block text-sm font-bold ${
                                isActive ? "text-navy" : "text-covblue"
                              }`}
                            >
                              {q.title}
                            </span>
                            <span className="mt-0.5 block text-xs text-slate-500">
                              {q.blurb}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
        {visible.length === 0 && (
          <p className="text-sm text-slate-500">
            No questions match &ldquo;{query}&rdquo;.
          </p>
        )}
      </nav>
    </div>
  );
}

export default function QuestionSidebar({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (q: Question) => void;
}) {
  return (
    <aside className="hidden self-start lg:sticky lg:top-24 lg:block">
      <QuestionPanel active={active} onSelect={onSelect} />
    </aside>
  );
}
