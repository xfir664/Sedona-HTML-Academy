# Debugging tools and patterns

## Scenario → approach

| Scenario | Approach |
|----------|----------|
| "It worked before" | `git bisect` — [git-bisect.md](git-bisect.md) |
| "I don't know where this runs" | Trace from entry point; log or breakpoint at boundaries |
| "Error deep in stack / wrong path or parameter" | Backward trace — [root-cause-tracing.md](root-cause-tracing.md) |
| "The data looks wrong" | Inspect after each transformation (parse → validate → map → persist) |
| "Only fails in production" | Compare env vars and versions; reproduce with prod-like config locally; check logs |
| "Intermittent" | Race, timing, uninitialized state — [isolation.md](isolation.md) |
| "Useless error message" | Search codebase for the thrown message or error code |
| "Failing CI only" | Diff env, Node/runtime version, and commands vs local; read full CI log |
| "UI janky / slow interaction, clean network" | Browser CPU profiler — [cpu-profiler-browser.md](cpu-profiler-browser.md) |

## Frontend: CPU profiler (browser)

Main-thread jank after UI edits: [cpu-profiler-browser.md](cpu-profiler-browser.md). Browser smoke before profiling — [`browser-verification`](../../../frontend/browser-qa/references/browser-verification.md).

## Common patterns (language-agnostic)

| Pattern | Clues |
|---------|--------|
| Off-by-one | Arrays, pagination, date ranges, loop bounds |
| Null / undefined | Missing guards, optional fields, uninitialized state |
| Race / ordering | Async without `await`, parallel writes, shared mutable state |
| Type coercion | String vs number, loose equality, parsed JSON shapes |
| Missing await | Promise returned but not awaited; fire-and-forget side effects |
| Environment mismatch | Works locally, fails in CI/prod — versions, env vars, paths |
| Stale cache | Old build artifact, CDN, in-memory cache, ORM session |

Stack-specific patterns (React closures, Nest pipes, etc.) → `backend/`, `frontend/` rules — not here.

## Logging

- Prefer project logger over `console.log` when the stack defines one.
- In tests, if logger output is hidden, temporary `console.error` is acceptable — remove before done; see [root-cause-tracing.md](root-cause-tracing.md).
- Remove temporary debug logs before considering the task done.
- Do not log secrets — see [`secrets-safety`](../../secrets-safety/SKILL.md).
