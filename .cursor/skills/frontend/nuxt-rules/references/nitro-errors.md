# Nitro BFF errors and Nuxt client

Nuxt layer on top of util policy: [`public-api-errors.mdc`](../../../../rules/frontend/public-api-errors/public-api-errors.mdc), JSON contract — [`api-error-contract.md`](../../../../rules/frontend/public-api-errors/references/api-error-contract.md), BFF process — [`bff-core.mdc`](../../../../rules/frontend/bff-core/bff-core.mdc), skill [`bff-proxy`](../../bff-proxy/SKILL.md).

**Not from agentic `nuxt-errors`:** `ValidationError` / `ConflictError` classes, `app.config.errorHandlers`, response interceptors, `useHandleActionError` + flash — template uses Nest + same-origin BFF with a different stack.

## Flow

```
Browser ─ useApi → /api/* ─▶ Nitro handler ─ fetch ─▶ Nest
         ◀── JSON (message, errors?) ◀── createError after map + log
```

| Where | Log | Response / UI |
|-----|-----|------------|
| `server/api/*.ts` | `logUpstreamProxyError` + full upstream / `console.error` in `toPublicError` | `createError` with short `message` (and `data` per contract) |
| `app/` (`useApi`, forms) | `console.error(err)` without secrets | `getPublicClientErrorMessage(err)` + `data.errors` for fields |

## Server: `server/utils/`

Keep pure functions in `upstream-proxy.ts` / `public-error.ts` (canonical Nitro BFF names):

| Function | Purpose |
|---------|------------|
| `extractUpstreamMessage(body, fallback)` | Text from upstream body for **log** and optional safe 400 |
| `looksLikeUpstreamLeak(text)` | URL, stack, `.ts:` — do not return in `message` |
| `toPublicUpstreamMessage(status, technical?)` | Status matrix → short RU `message` |
| `logUpstreamProxyError(context, status, technical)` | Full context only in server log |
| `toPublicError(cause, publicMessage, statusCode?)` | `catch` outside HTTP (`fetch` throw, network) → `createError` after `console.error` |

### Upstream proxy (`!res.ok`)

```typescript
import { createError } from "h3";
import {
  extractUpstreamMessage,
  logUpstreamProxyError,
  toPublicUpstreamMessage,
} from "../utils/upstream-proxy";

if (!res.ok) {
  const body = await res.json().catch(() => ({}));
  const technical = extractUpstreamMessage(body, "");
  logUpstreamProxyError("catalog", res.status, { status: res.status, body });
  throw createError({
    statusCode: res.status,
    message: toPublicUpstreamMessage(res.status, technical),
    // for 422 see below — add data.errors
  });
}
```

`createError` from `h3` — only way to return error from handler; do not return `{ error: upstream }` as success.

### HTTP 422 (validation)

Contract: [`api-error-contract.md`](../../../../rules/frontend/public-api-errors/references/api-error-contract.md) — `statusCode: 422`, general `message`, **`errors`: `Record<string, string[]>`** (short RU, no leaks).

1. On BFF **normalize** Nest / class-validator / Zod upstream to flat field object (pure function + `*.spec.ts`).
2. Do not pass raw `message[]` array or nested DTO to the browser.
3. Local validation in Nitro (shared Zod) — [`forms-shared-schema.md`](../../forms-validation/references/forms-shared-schema.md): `publicValidationError` → same JSON.

```typescript
const errors = mapUpstreamValidationToFields(body); // pure, unit-tested
throw createError({
  statusCode: 422,
  message: "Проверьте введённые данные.",
  data: {
    message: "Проверьте введённые данные.",
    errors,
  },
});
```

Extend `toPublicUpstreamMessage` for 422 only for general text; fields — always via `data.errors`.

### Log vs public message

- **In log:** full `body`, `technical`, stack from `catch`, handler context (`[proxy:catalog]`).
- **In JSON for client:** only leak-check-passed strings; for 5xx — fixed «Сервис временно недоступен…», no upstream host.

## Client: `useApi` + util policy

- BFF requests: `useApi()` / `useApiFetch()` with same-origin `baseURL` → `/api/...` (see `rules/bff-nitro/bff-nitro.mdc`).
- Shared toast / banner: **`getPublicClientErrorMessage(err)`** (`app/utils/publicClientError.ts`) — not `err.message` from ofetch (often `[POST] /api/...`).
- **422:** first field message — `err.data?.errors?.[fieldName]?.[0]`; form general text — `getPublicClientErrorMessage(err)` or `data.message`.
- **401 / 403:** redirect or toast in **composable / page / store** in `catch`, not global `errorHandlers` in `app.config`.

```typescript
import { getPublicClientErrorMessage } from "~/utils/publicClientError";

function readFieldErrors(err: unknown): Record<string, string[]> {
  if (!err || typeof err !== "object") return {};
  const data = (err as { data?: { errors?: unknown } }).data;
  const errors = data?.errors;
  if (!errors || typeof errors !== "object" || Array.isArray(errors)) return {};
  return errors as Record<string, string[]>;
}

try {
  await post("/api/auth/login", payload);
} catch (err) {
  submitError.value = getPublicClientErrorMessage(err);
  fieldErrors.value = readFieldErrors(err);
  if ((err as { statusCode?: number }).statusCode === 401) {
    await navigateTo("/login");
  }
}
```

Client status behavior aligned with BFF mapper — see table in `api-error-contract.md`.

## Route rules, cache and errors

- **`nitro.routeRules`:** security headers on `"/**"` — in template; for read-only GET you can use `swr`/`cache` (see [`bff-nitro.mdc`](../../../../rules/frontend/bff-nitro/bff-nitro.mdc)). **Do not** cache `/api/auth/**`, mutations and cookie responses.
- **Nitro cache does not store** status **≥400** and empty body — after upstream fix error does not “stick” in cache; when debugging 5xx first check stale SWR (temporarily `cache: false` on route).
- **Redirect/proxy** in route rules — do not replace `createError` in handler: upstream proxy without map still risks leaks; prefer explicit BFF + `toPublicUpstreamMessage`.

## Tests

- Unit: `server/utils/upstream-proxy.spec.ts` — `toPublicUpstreamMessage`, leak-check, **422 → errors** branches.
- **Do not** import `server/api/*.get.ts` in Vitest for error text — [`testing-seams.md`](../../../../rules/frontend/testing-core/references/testing-seams.md).
- Smoke walk all routes (agent): [`bff-nitro.mdc`](../../../../rules/frontend/bff-nitro/bff-nitro.mdc) § BFF smoke → [`playwright-testing-notes.md`](../../../../rules/frontend/testing-core/references/playwright-testing-notes.md).

## Dropped from agentic `nuxt-errors`

| Agentic | In canon |
|---------|----------|
| `ValidationError`, `ErrorResponse`, layer imports | JSON contract + `createError` / `data.errors` |
| `app.config.errorHandlers` / interceptors | Local `catch` + `getPublicClientErrorMessage` |
| `mapToFormErrors()`, typed 409/429 classes | Status + contract; branch in composable if needed |
| `useHandleActionError` + flash | `AppToast` / store UI in feature |
| Global `useErrorHandler` | Explicit handling in action composable |