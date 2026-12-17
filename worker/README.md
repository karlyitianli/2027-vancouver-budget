# Budget chat worker (phase 2)

Free-tier setup, no card anywhere. Takes about five minutes.

1. Gemini key (skip if you already have it): aistudio.google.com, sign in,
   "Get API key", create one. Free tier, no billing.
2. Cloudflare: on the "Make something new" screen click **Start with Hello
   World!**. Cloudflare creates a worker and opens the online editor.
3. Delete the default code, paste the whole contents of `worker.js`, Deploy.
4. Worker page: **Settings > Variables and Secrets > Add**. Type: Secret,
   name `GEMINI_API_KEY`, value: your key. Save and deploy.
   Optional: plain variable `MODEL` (default `gemini-3.5-flash-lite`).
5. Send the worker's URL (shown at the top, like
   `budget-chat.<your-subdomain>.workers.dev`) to Fo. The site is wired to
   fall back to retrieval-only replies until the URL is set.

The worker keeps the key server-side, answers only from the passages the site
sends (with page cites), throttles each visitor to 10 questions/minute, and
returns a quota signal the site turns into its apologetic fallback message.
It stores and logs nothing.
