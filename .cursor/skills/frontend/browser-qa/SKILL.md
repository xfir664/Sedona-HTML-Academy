---
name: browser-qa
description: >-
  Visual and network UI checks in Cursor browser after edits — snapshots,
  screenshots, console, /api network. Mandatory after substantive Vue layout /
  markup before closing the task; see rule ui-verification.
---

# Browser QA (frontend)

Opt-in. Details: [`references/browser-verification.md`](references/browser-verification.md), [`references/theme-qa.md`](references/theme-qa.md), [`ui-ux-design/references/a11y-browser-audit.md`](../ui-ux-design/references/a11y-browser-audit.md).

## When

- **Finished** layout / markup / Nuxt UI slot changes in `app/` (rule `ui-verification`)
- Finished UI/UX edits before PR
- Suspected hydration, 422 mapping, broken `/api` proxy

## When not to apply

- Backend only / unit tests only without UI
- User explicitly asks not to open browser

## Order

1. **Dev server URL** — checklist in [`browser-verification.md`](references/browser-verification.md) § Dev-server URL (logs in `terminals_folder`, do not guess port). Shell Tier C: [`shell-policy`](../../agent/shell-policy/SKILL.md) — no `pnpm dev` without explicit user request. E2e/playwright origin: [`playwright-testing-notes.md`](../../../rules/frontend/testing-core/references/playwright-testing-notes.md) § Dev-server URL.
2. Open affected routes.
3. Console + network on critical action (login, form submit, list).
4. On theme/breakpoint changes — `theme-qa.md`.
5. Interactions and forms — `form-testing` scenarios in `forms-validation` SKILL.
6. **Lag without console/network errors** — CPU profiler: [`cpu-profiler-browser`](../../agent/debug-policy/references/cpu-profiler-browser.md).

## Forms (brief)

- Invalid: field errors, submit blocked or 422 with `errors`
- Valid: success or redirect; network — `POST` to `/api/...`

## Opt-in: branch comparison in browser

Only on user request (visual PR, before/after). Two worktrees/ports, same routes, paired screenshots — [`browser-verification.md`](references/browser-verification.md) § Opt-in: visual branch comparison. Does not replace CI and is not required after every UI edit.

## E2E in the repo

Fixed flows — Playwright ([`playwright-testing-notes.md`](../../../rules/frontend/testing-core/references/playwright-testing-notes.md)); recording from browser — § Recording there and stack `e2e-and-api.md` / `testing-tiers.md` (do not duplicate steps in this skill).
