# Browser verification (after UI edits)

Adaptation of awesome `visual-qa-testing`, `verifying-in-browser`, `network-request-auditing`. Opt-in skill: [`browser-qa/SKILL.md`](../SKILL.md).

## When

After changes to components, layout, forms, styles, or routes — quick check in **Cursor browser MCP** (`cursor-ide-browser`), not replacing Playwright CI.

## Dev-server URL (before navigate)

Do not guess the port. Ideas from upstream `finding-dev-server-url` (adapted); Playwright/e2e — [`playwright-testing-notes.md`](../../../../rules/frontend/testing-core/references/playwright-testing-notes.md) § Dev-server URL.

**Shell policy:** [`shell-policy`](../../../agent/shell-policy/SKILL.md) — Tier **C**: agent **does not** run `pnpm dev` / `watch` until user explicitly asks. If no server — ask user to start dev in a separate terminal or agree on starting it.

Checklist (URL from logs):

1. Terminal folder from session context (`terminals_folder`) — one `*.txt` per session.
2. First ~10 lines of each file: `cwd`, `last_command` (`pnpm dev`, `npm run dev`, …). Skip clearly non-server commands (`git`, `lint`, …).
3. In full output of “server” terminals search for URL: `https?://(localhost|127\.0\.0\.1)(:\d+)`, for Nuxt/Next/Vite — `Local:` / `Ready` lines.
4. Build table: terminal → cwd → URL. Multiple origins — **ask** which to open (often dev 3000 vs e2e `webServer` 3100 — see `playwright.config.ts` in template root).
5. `EADDRINUSE`, `exit_code` in footer, crashed process — checklist **Блокеры:**; do not navigate to dead port.
6. No live dev — do not start silently; suggest `pnpm dev` in root of **affected** app root (Nuxt or Next project).

## Browser smoke steps

1. **Navigate** — `browser_navigate` to actual URL + affected route, not only `/`.
2. **Screenshot** — full page when layout is uncertain.
3. **Console** — hydration mismatch, failed imports, unhandled rejections.
4. **Network** — after form submit or list load:
   - requests to **same-origin** `/api/*`, not direct Nest URL;
   - 4xx/5xx on expected actions;
   - duplicate same GET on mount.

## CPU profiling

If smoke is clean but page **lags on interaction** — do not stop at screenshot/network: CPU profiler (awesome `profiling-performance`).

Procedure: [`cpu-profiler-browser`](../../../agent/debug-policy/references/cpu-profiler-browser.md) (CDP `Profiler.*` via `browser_cdp`). Short scenario table: [`tools.md`](../../../agent/debug-policy/references/tools.md).

## Opt-in: visual branch comparison (PR / before-after)

Only if user explicitly asks for visual diff between branches — **not** mandatory CI and not a Playwright replacement. Ideas from upstream `comparing-branches-visually`, `screenshotting-changelog` (adapted).

1. Base and feature at once: `git worktree` or isolated runner; base dev on **another port** (e.g. `PORT=3001`), feature — URL from checklist above.
2. Routes: `git diff <base> --name-only` on UI files → map to paths (`pages/`, `app/`, …).
3. One viewport (e.g. 1280×800); on mobile edits — repeat at ~375px.
4. Per route: screenshot base URL → screenshot feature URL; short text diff for PR.
5. Auth: sign in on **both** origins if guard requires it.
6. Cleanup: stop second dev, `git worktree remove`.

Recording flow in Playwright — zone [`playwright-testing-notes.md`](../../../../rules/frontend/testing-core/references/playwright-testing-notes.md) § Recording (different SA); here only manual browser smoke / screenshots.

## Related checklists

- Dev URL / e2e `baseURL`: [`playwright-testing-notes.md`](../../../../rules/frontend/testing-core/references/playwright-testing-notes.md) § Dev-server URL
- Shell (dev/watch): [`shell-policy`](../../../agent/shell-policy/SKILL.md)
- Theme / viewport: [`theme-qa.md`](theme-qa.md)
- A11y tree: [`ui-ux-design/references/a11y-browser-audit.md`](../../ui-ux-design/references/a11y-browser-audit.md)
- Forms: [`forms-validation/SKILL.md`](../../forms-validation/SKILL.md) § browser QA