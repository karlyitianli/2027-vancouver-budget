import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { GROUPS, type Question } from "@/data/budget";
import { filterQuestions, isSearching } from "@/lib/questionSearch";
import { SearchField } from "@/components/SearchField";

// Card-wrapped panel per Figma frame 13-53: "Questions" heading with a count
// pill, right-aligned search icon, numbered questions, green group headings.
// Categories are collapsible via caret toggles (Karl, Dec 14).
// The panel renders twice: in the desktop grid aside (hidden below lg) and
// inside the mobile hamburger menu in SiteHeader (Karl picked the hamburger,
// Dec 15). Tap targets were bumped for touch on the small screen.
export function QuestionPanel({
  active,
  onSelect,
  query: queryProp,
  onQueryChange,
}: {
  active: string;
  onSelect: (q: Question) => void;
  query?: string;
  onQueryChange?: (q: string) => void;
}) {
  // Controlled when the caller owns the query (the card search and this
  // search share one query, Karl, Dec 16); otherwise self-contained, as in
  // standalone embeds.
  const [fallbackQuery, setFallbackQuery] = useState("");
  const query = queryProp ?? fallbackQuery;
  const setQuery = onQueryChange ?? setFallbackQuery;
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  const searching = isSearching(query);
  const visible = filterQuestions(query);

  const toggle = (id: string) => setClosed((c) => ({ ...c, [id]: !c[id] }));

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-extrabold text-navy">Questions</h2>
        <span className="rounded-full bg-accent px-3 py-1 text-sm font-bold text-navy">
          {visible.length}
        </span>
      </div>
      <SearchField value={query} onChange={setQuery} className="mt-4" />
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
  query,
  onQueryChange,
}: {
  active: string;
  onSelect: (q: Question) => void;
  query?: string;
  onQueryChange?: (q: string) => void;
}) {
  return (
    <aside className="hidden self-start lg:sticky lg:top-24 lg:block">
      <QuestionPanel active={active} onSelect={onSelect} query={query} onQueryChange={onQueryChange} />
    </aside>
  );
}
