// Budget Explorer chat proxy - Cloudflare Worker (free plan, no card needed).
// Paste this file's contents into the dashboard editor (see worker/README.md).
//
// Secrets / variables (Settings > Variables and Secrets):
//   GEMINI_API_KEY  (type: Secret, required) - key from aistudio.google.com
//   MODEL           (optional) default "gemini-3.5-flash-lite"
//
// What it does: receives {question, history, passages} from the site, keeps the
// key server-side, asks Gemini to answer only from those passages with page
// citations, and streams the answer text back as plain text. No logging: the
// worker stores nothing.
//
// Free-tier behavior: when Gemini says 429 (daily quota) or a visitor exceeds
// the per-IP throttle, the worker returns {error:"quota"|"rate_limited"} and
// the site shows its apologetic message and falls back to retrieval replies.

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const RATE_PER_MIN = 10; // questions per visitor per minute

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed =
      origin === "https://karls.design" ||
      origin.endsWith(".karls.design") ||
      /^https?:\/\/localhost(:\d+)?$/.test(origin);
    const cors = {
      "Access-Control-Allow-Origin": allowed ? origin : "https://karls.design",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      Vary: "Origin",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return json({ error: "method" }, 405, cors);

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    if (!allow(ip)) return json({ error: "rate_limited" }, 429, cors);

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "bad_request" }, 400, cors);
    }
    const question = String(body.question || "").slice(0, 500);
    const passages = Array.isArray(body.passages) ? body.passages.slice(0, 5) : [];
    const history = Array.isArray(body.history) ? body.history.slice(-6) : [];
    if (!question || passages.length === 0) return json({ error: "bad_request" }, 400, cors);
    if (!env.GEMINI_API_KEY) return json({ error: "not_configured" }, 500, cors);

    const system =
      "You are the assistant for the City of Vancouver 2027 Budget Explorer, a " +
      "plain-language explainer of the City of Vancouver's Proposed 2027 Budget. " +
      "Answer ONLY from the numbered source passages the user provides. Rules: " +
      "every factual claim must come from those passages; cite the page like (p. 12) " +
      "at the end of the sentence that uses it; if the passages do not answer the " +
      "question, say so in one short sentence and suggest what to check instead; " +
      "never invent numbers; write 3-6 short sentences of plain prose with no " +
      "headings, no bullets, no markdown; plain, warm, factual.";

    const passageText = passages
      .map((p, i) => `[${i + 1}] (p. ${p.page}) ${String(p.text).slice(0, 900)}`)
      .join("\n\n");
    const contents = [
      ...history.map((h) => ({
        role: h.role === "assistant" ? "model" : "user",
        parts: [{ text: String(h.text || "").slice(0, 1200) }],
      })),
      { role: "user", parts: [{ text: `Source passages:\n\n${passageText}\n\nQuestion: ${question}` }] },
    ];

    const model = env.MODEL || DEFAULT_MODEL;
    let upstream;
    try {
      upstream = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents,
            generationConfig: { temperature: 0.3, maxOutputTokens: 400 },
          }),
        },
      );
    } catch {
      return json({ error: "upstream_unreachable" }, 502, cors);
    }

    if (upstream.status === 429 || upstream.status === 403) {
      return json({ error: "quota" }, 429, cors);
    }
    if (!upstream.ok || !upstream.body) {
      return json({ error: "upstream_error", status: upstream.status }, 502, cors);
    }

    // Re-emit Gemini's SSE as a plain stream of just the answer text.
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    let buf = "";
    const stream = new ReadableStream({
      async start(controller) {
        const reader = upstream.body.getReader();
        const emit = (line) => {
          const t = line.trim();
          if (!t.startsWith("data:")) return;
          const payload = t.slice(5).trim();
          if (!payload || payload === "[DONE]") return;
          try {
            const obj = JSON.parse(payload);
            const parts = (obj.candidates && obj.candidates[0] && obj.candidates[0].content && obj.candidates[0].content.parts) || [];
            for (const p of parts) if (p.text) controller.enqueue(encoder.encode(p.text));
          } catch {
            /* incomplete JSON; next chunk completes it */
          }
        };
        try {
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            buf += decoder.decode(value, { stream: true });
            let idx;
            while ((idx = buf.indexOf("\n")) >= 0) {
              emit(buf.slice(0, idx));
              buf = buf.slice(idx + 1);
            }
          }
          if (buf) emit(buf);
        } catch {
          /* visitor closed the panel mid-answer */
        }
        controller.close();
      },
    });
    return new Response(stream, {
      headers: {
        ...cors,
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  },
};

// In-memory sliding window per visitor. Per-isolate only: good enough to stop
// one person draining the day's quota, costs nothing to run.
const hits = new Map();
function allow(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60000);
  if (recent.length >= RATE_PER_MIN) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return true;
}

function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}
