import { GROUPS, questions, type Question } from "@/data/budget";

// Shared question-text filter used by both search inputs: the sidebar panel
// (desktop grid + menu drawer) and the card-level search above the question
// cards on phones and tablets, where the sidebar is hidden. Matching covers
// question title, blurb, and the group (category) label. An optional group id
// (Karl, Dec 16) narrows the result to one category for the card-level tabs.
export function filterQuestions(query: string, group?: string): Question[] {
  const q = query.trim().toLowerCase();
  let list = questions;
  if (q) {
    list = list.filter((item) => {
      const g = GROUPS.find((gr) => gr.id === item.group);
      return (
        item.title.toLowerCase().includes(q) ||
        item.blurb.toLowerCase().includes(q) ||
        (g ? g.label.toLowerCase().includes(q) : false)
      );
    });
  }
  if (group && group !== "all") {
    list = list.filter((item) => item.group === group);
  }
  return list;
}

export const isSearching = (query: string) => query.trim().length > 0;

// Short labels for the card-level category tabs under the below-lg search
// input (Karl, Dec 16): one word or less per category, in sidebar order.
const SHORT_LABELS: Record<(typeof GROUPS)[number]["id"], string> = {
  basics: "Basics",
  in: "Sources",
  out: "Spending",
  change: "Changes",
  "h-owner": "Homeowners",
  renter: "Renters",
  biz: "Business",
  watcher: "Journalists",
  parent: "Parents",
  student: "Students",
};

export const CATEGORY_TABS = GROUPS.map((g) => ({
  id: g.id,
  label: SHORT_LABELS[g.id] ?? g.label,
}));
