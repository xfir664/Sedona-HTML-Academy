# Web performance audit (frontend)

Ideas from awesome `auditing-performance`. Next RSC/waterfalls — [`next/.../react-performance.md`](../../next-rules/references/react-performance.md).

## Core Web Vitals (targets)

| Metric | Good | What to check |
|---------|--------|----------------|
| LCP | < 2.5s | Hero image/font, blocking CSS/JS |
| INP | < 200ms | Long handlers, extra re-renders |
| CLS | < 0.1 | Reserve height for media, fonts with `font-display` |

Locally: Lighthouse / DevTools Performance; in CI — optional, not required in template.

## Main thread (upstream `web-performance-audit`)

- [ ] Performance trace: **Long Tasks** > 50ms on critical route (common cause of bad **INP**)
- [ ] Input/submit handlers — no synchronous heavy work; debounce/`requestAnimationFrame` for expensive updates
- [ ] Third-party scripts and analytics — defer/async; do not block first interaction

## Bundle and render

- [ ] No obvious **request waterfalls** on server (sequential `await` without `Promise.all` where data is independent)
- [ ] Heavy client libraries — only in Client Components / dynamic import
- [ ] Images: sizes, modern formats where pipeline exists

## Network

- [ ] API via BFF `/api`, cache and pagination on lists
- [ ] No duplicate prefetch on same route

## After UI edits

Browser smoke + [`browser-verification.md`](browser-verification.md); on **INP** regression — [`cpu-profiler-browser`](../../../agent/debug-policy/references/cpu-profiler-browser.md).