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
  HTTP 400 with the exact Groq code `json_validate_failed` instead allows
  one same-model retry. Retry and fallback share one extra attempt and a
  single 10-second deadline. No retries for authentication, quota,
  network, malformed responses or generic service failures.
- POST JSON to `/api/chat` with a string `message` (800 characters maximum)
  and optional `history` (up to 40 user/assistant messages). Only topic IDs from recent user
  questions are passed as context. The response retains `answer` and `assistant`.
- Groq sees a compact topic catalog and selects IDs using strict structured output.
  Every selected ID is validated before summarizing project lists or limiting
  display to three sections. Three is a presentation limit, not a parsing limit.
  Recognized IntentBench follow-ups favor the specific method or results.
  Only reviewed text from `lib/facts.js` is returned. This bounds disclosure and fabrication
  but limits conversational variety. Topic selection can still be wrong.
  Update the offline status in the profile only after a verified restoration.
- Server logs contain per-attempt categories, model, duration, HTTP status and
  numeric usage or rate counters when available. A provider 429 maps to 503
  without retry. No messages, keys, prompts or provider bodies are logged.
- Only the exact GitHub Pages origin is allowed for cross-origin browsers.
  Requests without Origin remain possible. CORS is not authentication.
  The existing per-IP bucket (16 burst, 8/minute refill) is per warm instance,
  not a global quota. Use a trusted proxy that sets forwarding headers.
- 400/413 indicate invalid input, 403 a disallowed origin, 429 local throttling,
  502 invalid upstream response or transport failure, 503 unavailable service
  or configuration, and 504 timeout. Provider details are never returned.

[Groq models](https://console.groq.com/docs/models) ·
[Structured output](https://console.groq.com/docs/structured-outputs)
