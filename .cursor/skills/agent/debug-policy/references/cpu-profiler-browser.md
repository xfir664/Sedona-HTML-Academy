# CPU profiler (Cursor browser MCP)

Ideas from awesome `profiling-performance`. For **UI lag / INP** after smoke ([`browser-verification`](../../../frontend/browser-qa/references/browser-verification.md)) shows no console/network errors.

## When

- Click, scroll, or input feels stuck but network and console are clean.
- Suspect extra re-renders, heavy main-thread JS, or a long list without virtualization.

Does not replace: slow LCP / waterfalls — start with [`web-vitals`](../../../frontend/browser-qa/references/web-vitals.md) and Next [`react-performance`](../../../frontend/next-rules/references/react-performance.md).

## Steps

1. Dev server running; `browser_navigate` to the slow route.
2. `browser_lock` for a series of actions (see MCP instructions `cursor-ide-browser`).
3. **CDP Profiler** via `browser_cdp`:
   - `Profiler.enable` → `params: {}`
   - `Profiler.start` → `params: {}`
   - Reproduce the lag: `browser_click`, `browser_scroll`, `browser_fill` (2–5 s of interaction).
   - `Profiler.stop` → response often includes a `log_file` with the profile — read the file, not only the summary.
4. Look for: functions with highest `hitCount` / time on the hot path, synchronous main-thread work, unexpected library calls.
5. Minimal fix + short follow-up profile for comparison.

## Notes

- React **dev** inflates overhead; for contentious numbers — `build` + preview/start.
- A short session beats a long idle capture.
- Full upstream text: [`downloads/github/awesome-cursor-skills/resources/profiling-performance/SKILL.md`](../../../../downloads/github/awesome-cursor-skills/resources/profiling-performance/SKILL.md) (Cursor tool names may differ; canon uses **CDP** above).

## Typical fixes (frontend)

- `useMemo` / stable deps, debounce input/scroll handlers.
- Move heavy work to a worker or server (BFF when present).
- `dynamic import` for rare widgets; virtualization for long lists.
- Narrow `"use client"` (Next) or client-only islands (Nuxt).