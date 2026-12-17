// Phase 2: LLM answers through the Cloudflare Worker proxy (worker/worker.js).
// The worker keeps the Gemini key server-side, answers only from the passages
// the client retrieves, and streams plain text back. Deployed Dec 17 by Karl:
// 2027-vancouver-budget-chat.karl-yitian-li.workers.dev (worker/worker.js).
export const CHAT_WORKER_URL =
  "https://2027-vancouver-budget-chat.karl-yitian-li.workers.dev/";

export type HistoryTurn = { role: "user" | "assistant"; text: string };

export async function askLlmStream(
  question: string,
  history: HistoryTurn[],
  passages: { page: number; text: string }[],
  onChunk: (chunk: string) => void,
): Promise<"ok" | "quota" | "unavailable"> {
  if (!CHAT_WORKER_URL) return "unavailable";
  let res: Response;
  try {
    res = await fetch(CHAT_WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question,
        history,
        passages: passages.slice(0, 5).map((p) => ({ page: p.page, text: p.text })),
      }),
    });
  } catch {
    return "unavailable";
  }
  if (res.status === 429) return "quota";
  if (!res.ok || !res.body) return "unavailable";
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let got = false;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    if (chunk) {
      got = true;
      onChunk(chunk);
    }
  }
  return got ? "ok" : "unavailable";
}
