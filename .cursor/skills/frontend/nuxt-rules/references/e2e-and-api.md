# E2E and API integration (Playwright)

One Playwright config, **two tiers** in one runner: fixture `request` — full Nitro server pipeline; fixture `page` — UI, navigation, client validation.

Test seams (drivers, `/_dev/*`, env) — `rules/frontend/testing-core/references/testing-seams.md`; not duplicated here.

## Tier choice

| Behavior | Tier |
| --------- | ---- |
| Pure logic (utils, map upstream) | Unit (Vitest) — not Playwright |
| Composable in isolation | Unit (Vitest + `withSetup` / `@nuxt/test-utils`) |
| Component DOM, props/emits | Component (Testing Library) |
| Full server route (body, validation, side effects) | **API integration** (`request`) |
| Multi-step journey, guards, hydration | **UI E2E** (`page`) |
| Sanity: all `server/api` respond without 404/500 | **BFF smoke** (`request`, see below) |

Prefer **API integration** over UI E2E for server pipelines — faster and more stable with the same Playwright.

**BFF smoke** (upstream `api-smoke-testing`, adapted): discover `server/api/**/*.ts` → `request.get/post` with `failOnStatusCode: false`; 401/422 without creds — OK; 404/500 — bug. Does not replace specs for validation/auth/seams. Details: [`rules/frontend/testing-core/references/playwright-testing-notes.md`](../../../../rules/frontend/testing-core/references/playwright-testing-notes.md) § BFF smoke; Nuxt policy — [`bff-nitro.mdc`](../../../../rules/frontend/bff-nitro/bff-nitro.mdc).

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
    baseURL: 'http://localhost:3100',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'pnpm run dev -- --port 3100',
    url: 'http://localhost:3100',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      // driver-swap and test keys for providers — in testing-seams
      NUXT_DEVTOOLS: 'false',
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
```

Name: feature + slice (`happy-path`, `validation`, `errors`). One spec per slice — easier to localize failure.

## API integration — fixture `request`

Full Nitro pipeline without browser: body parse, validation, upstream, side effects via seams.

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

**This tier for:** status and error shape, auth boundaries, side effects via seams, honeypot / provider test keys, DB writes (via response or dev introspection).

At the top of the spec — comment why API tier was chosen while UI is covered in `*.validation.spec.ts`.

## UI E2E — fixture `page`

Client with no server equivalent: validation before submit, guards, conditional render, multi-step forms.

```ts
test('step blocked when required fields empty', async ({ page }) => {
  await page.goto('/contact/preferences')
  await page.getByRole('button', { name: /continue/i }).click()
  await expect(page).toHaveURL(/\/contact\/preferences$/)
  await expect(page.locator('[role="alert"]').first()).toBeVisible()
})
```

E2E forms before Vue hydration: `expect(async () => { ... }).toPass()` (see `rules/frontend/nuxt-testing/nuxt-testing.mdc`).

## Selectors

Priority like Testing Library: `getByRole` → `getByLabel` → `getByText` → `getByTestId`. Avoid CSS-only (`.btn-primary`).

Extra API/E2E anti-patterns (awesome cursorrules): [`rules/frontend/testing-core/references/playwright-testing-notes.md`](../../../../rules/frontend/testing-core/references/playwright-testing-notes.md).

## Auto-waiting

Playwright assertions retry automatically — no `waitForTimeout`; do not read `page.url()` synchronously instead of `expect(page).toHaveURL(...)`.

## Bot protection

Provider **test keys** (Turnstile / reCAPTCHA), not mock verifier — real code path. Keys and env — in `webServer.env` and testing-seams.

## Auth in e2e

1. **Preferred:** API seam `/api/_dev/login?as=…` + cookie on context.
2. **Simpler:** UI login once → `storageState` in setup project.

## Prerender / SEO

Dev server ≠ production HTML for `prerender: true`. For OG/canonical/sitemap — separate config against `pnpm run build && pnpm run preview`, assertions on **raw HTML** via `request.get('/')`, not via `page` after JS.

Separate CI job — build is slow.

## Fixtures / builders

Three or more specs with one payload — builder function with `Partial<>` overrides, type from shared schema (`~~/shared/...`), do not bloat base builder with scenario helpers.

## Recording flow → Playwright (awesome `recording-browser-flow-as-test`)

1. Walk scenario in Cursor browser; record steps (navigate, fill, click) by **role/name** from a11y tree.
2. Generate `tests/e2e/<feature>.spec.ts` with `@playwright/test`, locators `getByRole`, `getByLabel`.
3. Do not record XPath/CSS from devtools — only stable a11y selectors.
4. Smoke after recording: `pnpm exec playwright test` (see `playwright.config.ts`).

Browser smoke before committing spec: [`skills/frontend/browser-qa/SKILL.md`](../../browser-qa/SKILL.md).

## Component / composable tier (Vitest)

Playwright does not replace Vitest here. Brief gotchas (full table — [`testing.mdc`](../../../../rules/backend/testing/testing.mdc)):

- Pinia: active pinia in mount; composables with `inject` — setup helper / `@nuxt/test-utils`.
- Teleport modals — `screen` / `attachTo: document.body`.
- Async setup — `flushPromises` + `findBy*`; E2E UI — `toPass()` on hydration (§ above).

## What not to test on this tier

- Pure logic, map 422 — Vitest
- Props/emits contract — Testing Library
- Visual regression — out of scope