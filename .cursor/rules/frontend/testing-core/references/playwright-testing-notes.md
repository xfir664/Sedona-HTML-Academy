# Playwright — digest (awesome cursorrules)

Ideas from `playwright-api-testing`, `playwright-e2e-testing` cursorrules. Tier details: Nuxt [`e2e-and-api.md`](../../../../skills/frontend/nuxt-rules/references/e2e-and-api.md), Next [`testing-tiers.md`](../../../../skills/frontend/next-rules/references/testing-tiers.md).

## Shared rules

- **Same-origin** `/api/*` (BFF), not direct Nest/upstream URL in tests.
- Built-in fixtures **`request`** / **`page`** — **not** `pw-api-plugin`, not `baseURL` on external API.
- `test.describe` by feature/route; `it` name — expected behavior.
- **3–5** focused tests per spec; no visual regression / pixel-perfect.
- Errors: `failOnStatusCode: false` when asserting 4xx/422 body (API tier).

## API tier (`request`)

- Assert **status** and **JSON** (shape, `errors` on 422).
- Success and at least one negative case (invalid body, 401 boundary).
- Optional Zod `safeParse` on response — same style as shared schema ([`forms-shared-schema.md`](../../../../skills/frontend/forms-validation/references/forms-shared-schema.md)).
- Prefer API tier over UI when the server pipeline is what matters (see stack `testing.mdc`).

## UI tier (`page`)

- Selectors: **`getByRole` → `getByLabel` → `getByText` → `getByTestId`**; no XPath/CSS-only.
- Playwright auto-wait; no `setTimeout` — `toPass()` for hydration (stack `testing.mdc`).
- **`page.route`** — only if there is no seam and real BFF is impossible; does not replace API tier for handler contract.
- Critical flows (login, guards), not every click.

## A11y in Playwright (optional)

See [`ui-ux-design/references/a11y-browser-audit.md`](../../../../skills/frontend/ui-ux-design/references/a11y-browser-audit.md) § Playwright + axe.

## Dev-server URL (upstream `playwright` vendor + `finding-dev-server-url`, adapted)

Before UI tier / browser QA — **do not** guess the port:

1. Read terminal logs from `pnpm dev` (Nuxt/Next) — actual `Local:` URL.
2. If multiple dev processes — ask which origin to test; `baseURL` in `playwright.config.ts` = same origin.
3. Vendor `detectDevServers` and scripts in `/tmp` — agent ad-hoc automation only; **spec files** — in repo `tests/e2e/`, not `downloads/.../playwright/`.
4. BFF smoke (discover `server/api` / `app/api`): upstream `api-smoke-testing` ideas — short route walk via `request` + `failOnStatusCode: false`; does not replace contract specs for 422/auth.

## Recording and e2e bootstrap

Cross-link (full steps in stack, not duplicated here):

- Nuxt: [`e2e-and-api.md`](../../../../skills/frontend/nuxt-rules/references/e2e-and-api.md) § Recording flow → Playwright
- Next: [`testing-tiers.md`](../../../../skills/frontend/next-rules/references/testing-tiers.md) § Recording + `adding-e2e-tests`

Brief: record flow → `tests/e2e/<feature>.spec.ts` with a11y locators; template with Playwright ready — edit spec, not vendor skill dir; repo without e2e — one `playwright.config.ts`, `webServer` + `baseURL`, then smoke `pnpm exec playwright test`.

## Playwright integration vs Vitest `tests/integration/` (decision tree)

Upstream `playwright-integration-testing`, adapted:

```
Need real browser / layout / cookie / redirect?
  yes → Playwright (UI tier or API tier request)
  no → Vitest
    Only pure + mock driver / fixture chain?
      yes → unit or tests/integration/ (seam)
    HTTP JSON same-origin enough without UI?
      yes → Playwright API tier (prefer), not page.route as main contract
```

`page.route` + UI in one suite — **exception** (no seam, no real BFF); mass UI+mock — not canon. SCSS/Pinia/MobX — no visual regression tier.

## Do not take from awesome

- `playwright-integration-testing` as mass UI+mock — we use Vitest `tests/integration/` + API tier.
- `playwright-defect-tracking` (qa-shadow-report, case IDs) — project workflow, not template.