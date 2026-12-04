# A11y audit in the browser

Ideas from awesome `accessibility-auditing`. Complements the checklist in `ui-ux-design/SKILL.md`.

## Tool

Cursor browser MCP: **accessibility snapshot** (aria tree), not screenshot only.

## Checklist

- [ ] Interactive elements have an **accessible name** (text, `aria-label`, associated `<label>`)
- [ ] **Tab** order is logical; no `tabindex > 0`
- [ ] `focus-visible` is visible (see ui-ux-design skill)
- [ ] Modals: focus trap, Esc to close, focus return
- [ ] Forms: errors tied to fields (`aria-describedby` / visible text nearby)
- [ ] Icon buttons — not empty for AT
- [ ] Text/background contrast ≥ 4.5:1 (AA)

## Playwright + axe (optional, CI)

Ideas from awesome `playwright-accessibility-testing-cursorrules`. Only if the project already has `@axe-core/playwright` (or `axe-playwright`) — **not** required in the template.

- Smoke on 1–2 routes (login, main form): `injectAxe` / `checkA11y` after `page.goto`.
- Keyboard: prefer `getByRole` + real Tab flow, not fragile `document.activeElement.id`.
- Viewports: see [`theme-qa.md`](../../browser-qa/references/theme-qa.md).

Browser MCP audit remains the default for PRs; axe is an add-on in `tests/e2e/*.a11y.spec.ts` on request.

## Does not replace

Full WCAG audit — on project request; here — quick pass after a UI PR.