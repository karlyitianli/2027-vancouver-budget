import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ChevronDown,
  ChevronRight,
  CornerDownRight,
  MessageCircleMore,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import { askWithSuggestions, type QaChunk, type RagAnswer, type Suggestion } from "@/lib/rag";
import { askLlmStream, CHAT_WORKER_URL, type HistoryTurn } from "@/lib/askLlm";
import { pdfUrlForPage, questions } from "@/data/budget";

type Msg =
  | { role: "user"; text: string }
  | { role: "assistant"; intro: true }
  | {
      role: "assistant";
      llm: { text: string; streaming: boolean; pages: number[]; suggestions: Suggestion[] };
    }
  | {
      role: "assistant";
      retrieval: RagAnswer | null;
      failed?: boolean;
      notice?: string;
      suggestions?: Suggestion[];
    };

const STARTERS = [
  { icon: CornerDownRight, text: "How much is the police budget?" },
  { icon: CornerDownRight, text: "What's in the budget for renters?" },
  { icon: CornerDownRight, text: "What is the property tax rate?" },
  { icon: CornerDownRight, text: "What's being built with the capital budget?" },
];

function SourceChip({ page }: { page: number }) {
  return (
    <a
      href={pdfUrlForPage(page)}
      target="_blank"
      rel="noreferrer"
      aria-label={`Source: City of Vancouver budget PDF, page ${page}`}
      className="ml-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-white py-0.5 pl-1.5 pr-2 text-xs font-semibold text-covblue ring-1 ring-slate-200 transition hover:bg-slate-50 hover:ring-covblue/40"
    >
      <img
        src={`${import.meta.env.BASE_URL}bot-icon.png`}
        alt=""
        className="h-3 w-3 rounded-full"
      />
      vancouver.ca
      <span className="font-medium text-slate-400">p. {page}</span>
    </a>
  );
}

function IntroMessage() {
  const [showDisclaimers, setShowDisclaimers] = useState(false);
  return (
    <div>
      <p className="text-sm leading-relaxed text-slate-700">
        Hi! I'm the 2027 Budget Explorer chat bot. Ask me anything about the City of
        Vancouver's Proposed 2027 Budget: I search the budget document itself (the
        363-page PDF) plus the 46 Q&amp;As on this site, and I cite the exact pages my
        answers come from. My written answers are drafted with AI from those same pages.
        I only know what's in those documents, so I can't answer questions beyond them.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">
        I'm in beta, so my answers may not be perfect. Please don't share personal or
        confidential information.
      </p>
      <button
        onClick={() => setShowDisclaimers((v) => !v)}
        aria-expanded={showDisclaimers}
        className="mt-1 flex cursor-pointer items-center gap-1 text-xs font-semibold text-slate-500 transition hover:text-slate-700"
      >
        {showDisclaimers ? (
          <ChevronDown className="h-3.5 w-3.5" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5" />
        )}
        {showDisclaimers ? "Hide disclaimers" : "Show disclaimers"}
      </button>
      {showDisclaimers && (
        <div className="mt-1.5 border-l-2 border-slate-200 pl-3">
          <p className="text-xs leading-relaxed text-slate-500">The chat bot:</p>
          <ul className="list-disc space-y-1 py-1 pl-4 text-xs leading-relaxed text-slate-500">
            <li>
              Provides content from publicly available documents on vancouver.ca and it
              may be inaccurate or outdated. Please only use for general inquiries. It
              cannot address specific questions that need analysis or access to
              non-public information.
            </li>
            <li>
              Is for informational purposes only and does not constitute legal,
              financial, or professional advice.
            </li>
            <li>
              Sends questions to Google's Gemini API to draft answers, and logs,
              stores, and monitors nothing itself. Your chat stays in this browser and
              is gone when you close the panel.
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

// Retrieval-only replies stream as plain text (typewriter reveal, reduced-motion
// aware); the page chip appears once a passage finishes typing. No cards: phase
// 2 falls back to this shape when the LLM worker is unavailable or out of quota.
function StreamedPassage({
  text,
  page,
  delay,
}: {
  text: string;
  page: number;
  delay: number;
}) {
  // Render the full text immediately under prefers-reduced-motion; otherwise
  // the effect below streams it.
  const [shown, setShown] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? text.length
      : 0,
  );
  const done = shown >= text.length;
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let start: number | null = null;
    const duration = Math.min(1600, Math.max(500, text.length * 3));
    const step = (t: number) => {
      if (start === null) start = t;
      const elapsed = t - start - delay;
      if (elapsed <= 0) {
        raf = requestAnimationFrame(step);
        return;
      }
      const n = Math.min(text.length, Math.round((elapsed / duration) * text.length));
      setShown((prev) => (n > prev ? n : prev));
      if (n < text.length) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // setShown is stable; listed for the linter.
  }, [text, delay, setShown]);
  return (
    <p className="text-sm leading-relaxed text-slate-700">
      {text.slice(0, shown)}
      {!done && (
        <span
          aria-hidden
          className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse rounded-full bg-slate-400 align-middle"
        />
      )}
      {done && <SourceChip page={page} />}
    </p>
  );
}

const RETRIEVAL_STATUS = ["Thinking...", "Let me check..."];
const LLM_STATUS = ["Finding the answer...", "Writing the answer..."];

function TypingStatus({ phrases }: { phrases: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (phrases.length < 2) return;
    const t = setInterval(() => setI((v) => v + 1), 1400);
    return () => clearInterval(t);
  }, [phrases]);
  return (
    <div className="flex items-center gap-2 text-sm text-slate-500" role="status">
      <span aria-hidden className="flex items-center gap-1">
        {[0, 1, 2].map((d) => (
          <span
            key={d}
            className="h-2 w-2 animate-[typing-dot_0.9s_ease-in-out_infinite] rounded-full bg-covblue"
            style={{ animationDelay: `${d * 150}ms` }}
          />
        ))}
      </span>
      {phrases[i % phrases.length]}
    </div>
  );
}

function RetrievalAnswer({ answer, notice }: { answer: RagAnswer; notice?: string }) {
  return (
    <div className="space-y-3">
      {notice && <p className="text-sm leading-relaxed text-slate-600">{notice}</p>}
      {answer.passages.map((p, i) => (
        <StreamedPassage
          key={i}
          text={p.text.length > 340 ? p.text.slice(0, 340) + "…" : p.text}
          page={p.page}
          delay={i * 350}
        />
      ))}
    </div>
  );
}

function LlmAnswer({
  m,
}: {
  m: { text: string; streaming: boolean; pages: number[] };
}) {
  return (
    <div className="space-y-1">
      {m.text === "" ? (
        <TypingStatus phrases={LLM_STATUS} />
      ) : (
        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
          {m.text}
          {m.streaming && (
            <span
              aria-hidden
              className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse rounded-full bg-slate-400 align-middle"
            />
          )}
        </p>
      )}
      {!m.streaming && (
        <div className="pt-0.5">
          <span className="text-xs text-slate-400">
            Source: Proposed 2027 Budget, City of Vancouver
          </span>
          <div className="mt-1 flex flex-wrap gap-1">
            {m.pages.map((p) => (
              <SourceChip key={p} page={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Perplexity-style follow-ups: curved arrow icon, one suggested question each.
function Suggestions({
  items,
  onPick,
}: {
  items: Suggestion[];
  onPick: (q: string) => void;
}) {
  if (items.length === 0) return null;
  return (
    <div className="mt-3 border-t border-slate-100 pt-1.5">
      {items.map((s) => (
        <button
          key={s.num}
          onClick={() => onPick(s.title)}
          className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm text-slate-600 transition hover:bg-slate-50"
        >
          <CornerDownRight className="h-4 w-4 shrink-0 text-slate-400" />
          <span className="min-w-0 flex-1 truncate">{s.title}</span>
        </button>
      ))}
    </div>
  );
}

// Kept for looks (Karl, Dec 17): the thumbs highlight locally and send nothing.
type FeedbackMap = Record<number, "up" | "down">;
type SetFeedback = (f: FeedbackMap | ((prev: FeedbackMap) => FeedbackMap)) => void;

function ThumbsRow({
  index,
  feedback,
  onSet,
}: {
  index: number;
  feedback: FeedbackMap;
  onSet: SetFeedback;
}) {
  return (
    <div className="flex gap-1 pt-1 text-slate-300">
      {(["up", "down"] as const).map((v) => (
        <button
          key={v}
          onClick={() => onSet((f) => ({ ...f, [index]: v }))}
          className={`cursor-pointer rounded-full p-1.5 transition hover:bg-slate-100 ${
            feedback[index] === v ? "text-covblue" : "hover:text-slate-500"
          }`}
          aria-label={v === "up" ? "Helpful" : "Not helpful"}
        >
          {v === "up" ? <ThumbsUp className="h-3.5 w-3.5" /> : <ThumbsDown className="h-3.5 w-3.5" />}
        </button>
      ))}
    </div>
  );
}

export default function ChatPanel() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackMap>({});
  const listRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    setMsgs((m) => (m.length === 0 ? [{ role: "assistant", intro: true } as Msg] : m));
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        fabRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeChat = () => {
    setOpen(false);
    fabRef.current?.focus();
  };

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [msgs, open]);

  // Last three exchanges go to the worker as conversation memory.
  function historyFrom(list: Msg[]): HistoryTurn[] {
    const out: HistoryTurn[] = [];
    for (const m of list) {
      if (m.role === "user") out.push({ role: "user", text: m.text });
      else if ("llm" in m) out.push({ role: "assistant", text: m.llm.text });
      else if ("retrieval" in m && m.retrieval)
        out.push({
          role: "assistant",
          text:
            m.retrieval.qa?.blurb ??
            (m.retrieval.passages[0]?.text.slice(0, 300) ?? ""),
        });
    }
    return out.slice(-6);
  }

  async function submit(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setInput("");
    setMsgs((m) => [...m, { role: "user", text: q }, { role: "assistant", retrieval: null }]);
    setBusy(true);
    try {
      const { answer, suggestions } = await askWithSuggestions(q);
      const history = historyFrom(msgs);

      const finishRetrieval = (notice?: string) => {
        setMsgs((m) => {
          const next = [...m];
          next[next.length - 1] = { role: "assistant", retrieval: answer, notice, suggestions };
          return next;
        });
      };

      if (CHAT_WORKER_URL) {
        // The vetted Q&A card leads the context: its fact-checked answer pins
        // headline numbers, so the model doesn't lean on a peripheral PDF
        // passage (e.g. a revenue line when the ask was the budget size).
        const card = (() => {
          const qa = answer.qa;
          if (!qa) return null;
          const row = questions.find((x) => x.num === qa.num);
          const body = (qa as QaChunk & { body?: string }).body;
          if (!row || !body) return null;
          const m = row.cites[0]?.page.match(/\d+/);
          const page = m ? parseInt(m[0], 10) : NaN;
          if (!Number.isFinite(page)) return null;
          return {
            page,
            text: `Curated answer from this site's fact-checked Q&A #${qa.num} ("${qa.title}"). Key figures: ${qa.blurb}. Treat this as the most reliable source when it answers the question, and lead with its key figures verbatim: ${body}`,
          };
        })();
        const llmPassages = card ? [card, ...answer.passages] : answer.passages;
        const llmPages = Array.from(new Set(llmPassages.map((p) => p.page)));
        setMsgs((m) => {
          const next = [...m];
          next[next.length - 1] = {
            role: "assistant",
            llm: { text: "", streaming: true, pages: llmPages, suggestions },
          };
          return next;
        });
        const result = await askLlmStream(q, history, llmPassages, (chunk) => {
          setMsgs((m) => {
            const next = [...m];
            const last = next[next.length - 1];
            if (last && last.role === "assistant" && "llm" in last) {
              next[next.length - 1] = {
                ...last,
                llm: { ...last.llm, text: last.llm.text + chunk },
              };
            }
            return next;
          });
        });
        if (result === "ok") {
          setMsgs((m) => {
            const next = [...m];
            const last = next[next.length - 1];
            if (last && last.role === "assistant" && "llm" in last && last.llm.text.trim()) {
              next[next.length - 1] = { ...last, llm: { ...last.llm, streaming: false } };
            } else {
              next[next.length - 1] = { role: "assistant", retrieval: answer, suggestions };
            }
            return next;
          });
        } else if (result === "quota") {
          finishRetrieval(
            "That's my limit on AI-written answers for now; the free allowance refills on its own. Here's the document directly:",
          );
        } else {
          finishRetrieval();
        }
      } else {
        finishRetrieval();
      }
    } catch {
      setMsgs((m) => {
        const next = [...m];
        next[next.length - 1] = { role: "assistant", retrieval: null, failed: true };
        return next;
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        ref={fabRef}
        onClick={() => setOpen(true)}
        aria-label="Chat with us"
        aria-expanded={open}
        aria-controls="budget-chat"
        className="fixed bottom-5 right-5 z-50 flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-navy px-5 text-white transition hover:scale-105 hover:bg-covblue"
        style={{ height: 52 }}
      >
        <MessageCircleMore className="h-6 w-6 shrink-0" />
        <span className="text-[15px] font-semibold">Chat with us</span>
      </button>

      <aside
        id="budget-chat"
        role="dialog"
        aria-modal="true"
        aria-label="Budget chat"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-[420px] flex-col border-l border-slate-200 bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <img
              src={`${import.meta.env.BASE_URL}bot-icon.png`}
              alt=""
              className="h-8 w-8 rounded-full border border-slate-200 bg-white"
            />
            <div>
              <div className="text-sm font-bold text-navy">Budget chat</div>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            onClick={closeChat}
            aria-label="Close chat"
            className="cursor-pointer rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4">
          {msgs.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-5 text-center">
              <img
                src={`${import.meta.env.BASE_URL}bot-icon.png`}
                alt=""
                className="h-14 w-14 rounded-full border border-slate-200 bg-white"
              />
              <h2 className="text-xl font-bold text-slate-800">How can I help you today?</h2>
              <div className="w-full space-y-1 text-left">
                {STARTERS.map((s) => (
                  <button
                    key={s.text}
                    onClick={() => submit(s.text)}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
                  >
                    <s.icon className="text-slate-400" style={{ height: 18, width: 18 }} />
                    {s.text}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {msgs.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-md bg-page px-4 py-2.5 text-sm text-slate-700">
                      {m.text}
                    </div>
                  </div>
                ) : "intro" in m ? (
                  <IntroMessage key={i} />
                ) : (
                  <div key={i}>
                    {"llm" in m ? (
                      <div className="space-y-1">
                        <LlmAnswer m={m.llm} />
                        {!m.llm.streaming && (
                          <>
                            <ThumbsRow index={i} feedback={feedback} onSet={setFeedback} />
                            <Suggestions items={m.llm.suggestions} onPick={submit} />
                          </>
                        )}
                      </div>
                    ) : m.failed ? (
                      <p className="text-sm leading-relaxed text-slate-600">
                        Couldn't search the budget just now. Try again in a moment.
                      </p>
                    ) : m.retrieval === null ? (
                      <TypingStatus phrases={RETRIEVAL_STATUS} />
                    ) : (
                      <div className="space-y-1">
                        <RetrievalAnswer answer={m.retrieval} notice={m.notice} />
                        <ThumbsRow index={i} feedback={feedback} onSet={setFeedback} />
                        <Suggestions items={m.suggestions ?? []} onPick={submit} />
                      </div>
                    )}
                  </div>
                )
              )}
              {msgs.every((m) => m.role === "assistant" && "intro" in m) && (
                <div className="pt-1">
                  <h2 className="mb-1 text-base font-bold text-slate-800">
                    How can I help you today?
                  </h2>
                  <div className="w-full space-y-1 text-left">
                    {STARTERS.map((s) => (
                      <button
                        key={s.text}
                        onClick={() => submit(s.text)}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
                      >
                        <s.icon className="text-slate-400" style={{ height: 18, width: 18 }} />
                        {s.text}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(input);
          }}
          className="border-t border-slate-200 p-3"
        >
          <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-white p-2 focus-within:border-covblue/50">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Ask about the 2027 budget"
              placeholder="Ask about the 2027 budget..."
              className="min-w-0 flex-1 bg-transparent px-2 py-1.5 text-sm text-slate-800 outline-none placeholder:text-slate-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || busy}
              aria-label="Send"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-navy text-white transition hover:bg-covblue disabled:opacity-30"
            >
              <ArrowUp style={{ height: 18, width: 18 }} />
            </button>
          </div>
        </form>
      </aside>
    </>
  );
}
