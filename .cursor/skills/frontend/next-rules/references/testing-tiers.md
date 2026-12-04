# E2E and API integration (Playwright, Next)

One Playwright config, **two tiers** in one runner: fixture `request` — full Route Handler pipeline (`app/api/**/route.ts`); fixture `page` — UI, middleware, Client Component hydration.

Test seams (drivers, optional `/_dev/*`, env) — `rules/frontend/testing-core/references/testing-seams.md`; not duplicated here.

General pyramid and commands — `rules/frontend/testing-core/testing-core.mdc`. Tier table in `rules/frontend/nuxt-testing/nuxt-testing.mdc`. Recording flow and Playwright bootstrap in repo without e2e — [`rules/frontend/testing-core/references/playwright-testing-notes.md`](../../../../rules/frontend/testing-core/references/playwright-testing-notes.md) § Recording and bootstrap e2e (steps there; Nuxt analogue — [`e2e-and-api.md`](../../nuxt-rules/references/e2e-and-api.md) § Recording, same tier canon).

## Tier choice

| Behavior | Tier |
| --------- | ---- |
| Pure utils, map upstream → public JSON | Unit (Vitest) — not Playwright |
| Hook / store logic in isolation | Unit (Vitest, no mount or `@testing-library/react` as needed) |
| Component DOM, props, events, a11y | **Component** (Vitest + RTL) |
| Full Route Handler (body, validation, side effects) | **API integration** (`request`) |
| Login, middleware guards, multi-step journey | **UI E2E** (`page`) |

Prefer **API integration** over UI E2E for server logic — faster and more stable with the same Playwright.

**Route Handlers:** do not import `route.ts` in Vitest for error text — unit on pure map; full HTTP — `request` tier (see testing-seams).

## Setup

```ts
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false, // shared in-memory seams — see testing-seams
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'pnpm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      // driver-swap and test keys for providers — in testing-seams
    },
  },
})
```

- **`workers: 1` + `fullyParallel: false`** — if seams hold in-memory state; otherwise parallelize.
- **`reuseExistingServer: !CI`** — locally attach to running dev; in CI always fresh process.
- **`trace: 'retain-on-failure'`** — trace only on failing tests.

```json
"scripts": {
  "test:e2e": "playwright test",
  "test:e2e:ui": "playwright test --ui"
}
```

## File layout

```
tests/e2e/
├── auth.login.spec.ts
├── contact.happy-path.spec.ts   ← API tier
└── contact.validation.spec.ts   ← UI tier
tests/integration/               ← Vitest, not Playwright (BFF / wiring chains)
```

Name: feature + slice (`happy-path`, `validation`, `errors`). One spec per slice — easier to localize failure.

## API integration — fixture `request`

Full Next pipeline without browser: body parse, Zod/validation, upstream, cookies if needed, side effects via seams.

```ts
import { test, expect } from '@playwright/test'

const validPayload = { /* form fields + turnstileToken, honeypot website: '' */ }

test.beforeEach(async ({ request }) => {
  await request.get('/api/_dev/emails?clear=1') // only if seam accepted in project
})

test('POST /api/contact → 200 and side effect', async ({ request }) => {
  const res = await request.post('/api/contact', { data: validPayload })
  expect(res.status()).toBe(200)
  const body = await res.json()
  expect(body.ok).toBe(true)
})
```

**This tier for:** status and error shape, auth boundaries on handler, side effects via seams, honeypot / provider test keys.

At the top of the spec — comment why API tier was chosen while UI is covered in `*.validation.spec.ts`.

## UI E2E — fixture `page`

Client with no server equivalent: validation before submit, `middleware` redirect, conditional render, MobX-driven UI, multi-step forms.

```ts
test('protected route redirects without cookie', async ({ page }) => {
  await page.goto('/dashboard')
  await expect(page).toHaveURL(/\/login/)
})

test('step blocked when required fields empty', async ({ page }) => {
  await page.goto('/contact/preferences')
  await page.getByRole('button', { name: /continue/i }).click()
  await expect(page).toHaveURL(/\/contact\/preferences$/)
  await expect(page.getByRole('alert').first()).toBeVisible()
})
```

Forms and React hydration: wrap flaky assertions in `expect(async () => { ... }).toPass()` (see `rules/frontend/nuxt-testing/nuxt-testing.mdc`, `isHydrationMessage` in unit).

Extra API/E2E (awesome cursorrules): [`rules/frontend/testing-core/references/playwright-testing-notes.md`](../../../../rules/frontend/testing-core/references/playwright-testing-notes.md).

## Selectors

Priority like Testing Library: `getByRole` → `getByLabel` → `getByText` → `getByTestId`. Avoid CSS-only (`.btn-primary`).

## Auto-waiting

Playwright assertions retry automatically — no `waitForTimeout`; do not read `page.url()` synchronously instead of `expect(page).toHaveURL(...)`.

## Bot protection

Provider **test keys** (Turnstile / reCAPTCHA), not mock verifier in production path — real code path. Keys and env — in `webServer.env` and testing-seams.

## Auth in e2e

1. **Preferred:** API seam (e.g. `/api/_dev/login?as=…`) + cookie on context.
2. **Simpler:** UI login once → `storageState` in setup project.

**Middleware** check (`accessToken` cookie) — UI tier (`page`) or API + manual cookie on context.

## Static / metadata / RSC

`next dev` ≠ production HTML for static/ISR. For OG/canonical/sitemap — separate run `pnpm run build && pnpm run start` (or preview), assertions on **raw HTML** via `request.get('/')`, not via `page` after JS.

Separate CI job — build is slow.

## Integration (Vitest, not Playwright)

`tests/integration/` — pure + fixture chain, rarely full handler via test harness. Do not duplicate what API tier Playwright already covers if you need HTTP contract.

## Fixtures / builders

Three or more specs with one payload — builder with `Partial<>` overrides, type from shared schema, do not bloat base builder with scenario helpers.

## Recording + bootstrap e2e (awesome `recording-browser-flow-as-test`, `adding-e2e-tests`)

Full checklist dev URL, bootstrap vs template with Playwright ready — **only** [`rules/frontend/testing-core/references/playwright-testing-notes.md`](../../../../rules/frontend/testing-core/references/playwright-testing-notes.md) § Recording and bootstrap e2e. Here — Next tier specifics:

1. Walk scenario in Cursor browser; steps by **role/name** (a11y tree), not XPath/CSS from devtools.
2. `tests/e2e/<feature>.spec.ts` — `getByRole`, `getByLabel`; avoid fragile CSS.
3. Login / middleware guards — prefer API tier if it covers contract; UI tier for redirect/cookie / MobX-only UI.
4. Repo without Playwright — one `playwright.config.ts`, `webServer` + `baseURL` (as § Setup above), smoke `pnpm exec playwright test`; do not vendor skill dir in `downloads/`.

Browser smoke before committing spec: [`skills/frontend/browser-qa/SKILL.md`](../SKILL.md).

## What not to test on Playwright tier

- Pure logic, map 422 — Vitest
- Props contract / simple RSC without branches — usually no RTL
- Visual regression — out of scope