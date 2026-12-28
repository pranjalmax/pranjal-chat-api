# MAX portfolio API

Node 22 Vercel function for the portfolio. The public frontend remains offline.
This branch disables its own Git-triggered Vercel preview. It does not change
production settings. A future merge may trigger production deployment.

## Local checks

No runtime packages are required. Run `npm test` for offline mocked tests.
For an authorized, billable smoke check, provide `GROQ_API_KEY` privately
to the process and run `node scripts/check-live.js`. Never paste a key into
source, logs, a browser build, or a pull request. The check prints public
answers and end-to-end handler times, including local redirects. It stops on
provider errors. Mocked tests do not establish model access or routing quality.

## Configuration and behavior

- Use a server-only Groq key. Leave `GROQ_MODEL` unset for
  `openai/gpt-oss-20b`, or set it to that ID or `openai/gpt-oss-120b`.
  Unknown configurations fail closed. A 20B request can fall back once to
  120B for explicit missing, retired or unavailable model errors only.
  Both attempts share 10 seconds. No retries for authentication, quota,
  network, malformed responses or generic service failures.
- POST JSON to `/api/chat` with a string `message` (800 characters maximum)
  and optional `history` (up to 40 user/assistant messages). Only recent user
  questions are used for context. The response retains `answer` and `assistant`.
- Groq selects public sections using strict structured output. Only reviewed
  text from `lib/facts.js` is returned. This bounds disclosure and fabrication
  but limits conversational variety. Topic selection can still be wrong.
  Update the offline status in the profile only after a verified restoration.
- Only the exact GitHub Pages origin is allowed for cross-origin browsers.
  Requests without Origin remain possible. CORS is not authentication.
  The existing per-IP bucket (16 burst, 8/minute refill) is per warm instance,
  not a global quota. Use a trusted proxy that sets forwarding headers.
- 400/413 indicate invalid input, 403 a disallowed origin, 429 local throttling,
  502 invalid upstream response or transport failure, 503 unavailable service
  or configuration, and 504 timeout. Provider details are never returned.

[Groq models](https://console.groq.com/docs/models) ·
[Structured output](https://console.groq.com/docs/structured-outputs)
