# Isolation techniques

## By layer

| Question | How to check |
|----------|----------------|
| Frontend or backend? | Network tab / API client: does the request leave the client? What status and body return? |
| API or service logic? | Call endpoint directly (`curl`, HTTP client, integration test) bypassing UI. |
| Database or code? | Query or log data at read/write boundaries; compare with what the code expects. |
| Config or code? | Compare env / config schema with a known-good environment; diff `.env.example` vs actual keys (values masked). |
| This module or dependency? | Minimal repro in a test or script that imports only the suspect unit. |

## Binary search in code

1. Identify the smallest path from entry (request, test, CLI) to failure.
2. Disable or bypass half the path (feature flag, mock, early return).
3. Re-run reproduction.
4. Repeat on the half that still fails.

Prefer tests and read-only inspection over large commented blocks left in the tree.

## Intermittent failures

Look for: race conditions, missing `await`, shared mutable state, time-dependent logic, cache staleness, flaky external services.

Stabilize with a single-threaded repro or a focused test before fixing.
