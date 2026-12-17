import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Building2,
  ChevronDown,
  ChevronRight,
  Home,
  MessageCircle,
  Percent,
  Scale,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import { ask, type RagAnswer } from "@/lib/rag";
import { PDF_URL, pdfUrlForPage } from "@/data/budget";

type Msg =
  | { role: "user"; text: string }
  | { role: "assistant"; answer: RagAnswer | null; failed?: boolean }
  | { role: "assistant"; intro: true };

const STARTERS = [
  { icon: Scale, text: "How much is the police budget?" },
  { icon: Home, text: "What's in the budget for renters?" },
  { icon: Percent, text: "What is the property tax rate?" },
  { icon: Building2, text: "What's being built with the capital budget?" },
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
        src={`${import.meta.env.BASE_URL}favicon.svg`}
        alt=""
        className="h-3 w-3"
      />
      vancouver.ca
      <span className="font-medium text-slate-400">p. {page}</span>
    </a>
  );
}

function IntroMessage() {
  const [showDisclaimers, setShowDisclaimers] = useState(true);
  return (
    <div>
      <p className="text-sm leading-relaxed text-slate-700">
        Hi! I'm the 2027 Budget Explorer chat bot. I'm here to answer your questions and
        provide information, directing you to information on vancouver.ca when needed.
      </p>
      <p className="text-sm leading-relaxed text-slate-700">
        I'm currently in a testing phase (beta), which means I'm still improving and
        learning from your feedback. You can help me get better by submitting feedback
        after each of my responses. Please do not share any personal, confidential, or
        sensitive information.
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
            <li>Interactions are logged and monitored to improve service quality.</li>
          </ul>
          <a
            href="https://vancouver.ca/your-government/terms-of-use.aspx"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-semibold text-covblue hover:underline"
          >
            Terms of Use
          </a>
        </div>
      )}
    </div>
  );
}

// Karl (Dec 17): bot replies are plain text instead of grey bubbles. There is
// no language model in phase 1 (answers come from the static search index), so
// "streaming" is a typewriter reveal of each retrieved passage, with its page
// chip appearing once the text is fully shown. Honors prefers-reduced-motion
// by rendering instantly.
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

function AnswerBody({ answer }: { answer: RagAnswer }) {
  return (
    <div className="space-y-3">
      {answer.qa && (
        <a
          href={PDF_URL}
          target="_blank"
          rel="noreferrer"
          className="block rounded-xl border border-slate-200 bg-page p-3 transition hover:border-covblue/40"
        >
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Question {answer.qa.num}
          </div>
          <div className="mt-0.5 font-bold text-navy">{answer.qa.title}</div>
          <div className="mt-1 text-sm text-slate-600">{answer.qa.blurb}</div>
        </a>
      )}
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

export default function ChatPanel() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Record<number, "up" | "down">>({});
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

  async function submit(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setInput("");
    setMsgs((m) => [...m, { role: "user", text: q }, { role: "assistant", answer: null }]);
    setBusy(true);
    try {
      const answer = await ask(q);
      setMsgs((m) => {
        const next = [...m];
        next[next.length - 1] = { role: "assistant", answer };
        return next;
      });
    } catch {
      setMsgs((m) => {
        const next = [...m];
        next[next.length - 1] = { role: "assistant", answer: null, failed: true };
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
        aria-label="Ask about the budget"
        aria-expanded={open}
        aria-controls="budget-chat"
        className="fixed bottom-5 right-5 z-50 flex cursor-pointer items-center justify-center rounded-full bg-navy text-white shadow-lg transition hover:scale-105 hover:bg-covblue"
        style={{ height: 52, width: 52 }}
      >
        <MessageCircle className="h-6 w-6" />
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
              className="h-8 w-8 rounded-full bg-white shadow-sm"
            />
            <div>
              <div className="text-sm font-bold text-navy">Budget chat</div>
              <div className="text-xs text-slate-500">Ask the 2027 budget document</div>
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
                className="h-14 w-14 rounded-full bg-white shadow-md"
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
                    {m.failed ? (
                      <p className="text-sm leading-relaxed text-slate-600">
                        Couldn't search the budget just now. Try again in a moment.
                      </p>
                    ) : m.answer === null ? (
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-covblue" />
                        Searching the budget...
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <AnswerBody answer={m.answer} />
                        <div className="flex gap-1 pt-1 text-slate-300">
                          {(["up", "down"] as const).map((v) => (
                            <button
                              key={v}
                              onClick={() => setFeedback((f) => ({ ...f, [i]: v }))}
                              className={`cursor-pointer rounded-full p-1.5 transition hover:bg-slate-100 ${
                                feedback[i] === v ? "text-covblue" : "hover:text-slate-500"
                              }`}
                              aria-label={v === "up" ? "Helpful" : "Not helpful"}
                            >
                              {v === "up" ? <ThumbsUp className="h-3.5 w-3.5" /> : <ThumbsDown className="h-3.5 w-3.5" />}
                            </button>
                          ))}
                        </div>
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
