import { GROUPS, questions, type Question } from "@/data/budget";

// Shared question-text filter used by both search inputs: the sidebar panel
// (desktop grid + menu drawer) and the card-level search above the question
// cards on phones and tablets, where the sidebar is hidden. Matching covers
// question title, blurb, and the group (category) label.
export function filterQuestions(query: string): Question[] {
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
}

export const isSearching = (query: string) => query.trim().length > 0;
