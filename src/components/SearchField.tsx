import { Search, X } from "lucide-react";

// Search input shared by the sidebar Questions panel and the card-level
// search above the question cards (Karl, Dec 16): loupe on the left, and a
// small clear (x) button on the right that appears only while there is text
// to clear.
export function SearchField({
  value,
  onChange,
  label = "Search the questions",
  className = "",
}: {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  className?: string;
}) {
  const hasText = value.trim().length > 0;
  return (
    <div className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-covblue" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        placeholder="Search the questions..."
        className={`w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 ${hasText ? "pr-10" : "pr-4"} text-sm text-slate-700 placeholder:text-slate-500 focus:border-covblue focus:outline-none focus:ring-2 focus:ring-covblue/20`}
      />
      {hasText && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-slate-400 transition-colors hover:bg-page hover:text-navy"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
