# Route Handler BFF errors and Next client

Next layer on util policy: [`public-api-errors.mdc`](../../../../rules/frontend/public-api-errors/public-api-errors.mdc), JSON contract — [`api-error-contract.md`](../../../../rules/frontend/public-api-errors/references/api-error-contract.md), BFF process — [`bff-core.mdc`](../../../../rules/frontend/bff-core/bff-core.mdc), skill [`bff-proxy`](../SKILL.md). Handler rule: [`bff-routes.mdc`](../../../../rules/frontend/bff-routes/bff-routes.mdc).

**Not from agentic `nuxt-errors`:** `ValidationError` / `ConflictError` classes, global React error boundaries as sole API error point, response interceptors, `useHandleActionError` + flash — Next stack uses local `catch` + MobX/toast.

## Flow

```
Browser ─ useApi → /api/* ─▶ Route Handler ─ fetch ─▶ upstream HTTP API (Nest, FastAPI, …)
         ◀── JSON (message, errors?) ◀── NextResponse.json after map + log
```

| Where | Log | Response / UI |
|-----|-----|------------|
| `src/app/api/**/route.ts` | `logUpstreamProxyError` + full upstream / `console.error` in `catch` | `NextResponse.json` with short `message` (and fields per contract) |
| Client (`useApi`, forms, store) | `console.error(err)` without secrets | `getPublicClientErrorMessage(err)` + `data.errors` for fields |

Upstream — **any** HTTP API, not only Nest: mappers are not tied to Nest envelope; validation normalization — pure functions + unit test.

## Server: `src/lib/bff/` (or `src/utils/`)

Keep pure functions (same names as in `server/utils/upstream-proxy.ts`):

| Function | Purpose |
|---------|------------|
| `extractUpstreamMessage(body, fallback)` | Text from upstream body for **log** and optional safe 400 |
| `looksLikeUpstreamLeak(text)` | URL, stack, `.ts:` — do not return in `message` |
| `toPublicUpstreamMessage(status, technical?)` | Status matrix → short RU `message` |
| `logUpstreamProxyError(context, status, technical)` | Full context only in server log |
| `mapUpstreamValidationToFields(body)` | 422: Nest / class-validator / Zod / Laravel → `Record<string, string[]>` |

### Upstream proxy (`!res.ok`)

```typescript
import { NextResponse } from "next/server";
import {
  extractUpstreamMessage,
  logUpstreamProxyError,
  toPublicUpstreamMessage,
  mapUpstreamValidationToFields,
} from "@/lib/bff/upstream-proxy";

if (!res.ok) {
  const body = await res.json().catch(() => ({}));
  const technical = extractUpstreamMessage(body, "");
  logUpstreamProxyError("catalog", res.status, { status: res.status, body });

  if (res.status === 422) {
    const errors = mapUpstreamValidationToFields(body);
    return NextResponse.json(
      {
        statusCode: 422,
        message: "Проверьте введённые данные.",
        errors,
      },
      { status: 422 }
    );
  }

  return NextResponse.json(
    {
      statusCode: res.status,
      message: toPublicUpstreamMessage(res.status, technical),
    },
    { status: res.status }
  );
}
```

Do not return raw upstream body as “success” JSON. Do not pass `await res.text()` into `message` without map and leak-check.

### HTTP 422 (validation)

Contract: [`api-error-contract.md`](../../../../rules/frontend/public-api-errors/references/api-error-contract.md) — `statusCode: 422`, general `message`, **`errors`: `Record<string, string[]>`**.

1. On BFF **normalize** upstream validation to flat field object (pure + `*.spec.ts`).
2. Do not send raw `message[]` array or nested DTO to browser.
3. Local handler validation (shared Zod) — [`forms-shared-schema.md`](../../forms-validation/references/forms-shared-schema.md): same JSON as proxy 422.

Extend `toPublicUpstreamMessage` for 422 only for general text; fields — always via `errors` in body.

### Log vs public message

- **In log:** full `body`, `technical`, stack from `catch`, context (`[proxy:catalog]`).
- **In JSON for client:** only leak-check-passed strings; for 5xx — fixed «Сервис временно недоступен…», no upstream host.

### Network and `catch` outside HTTP

On `fetch` throw / DNS / timeout — `console.error` with full context, client gets `NextResponse.json({ statusCode: 502, message: "…" }, { status: 502 })` (or 503 per team policy), no stack in body.

## Client: `useApi` + same-origin `/api`

- **Base URL:** empty string `""` or explicit app origin — paths `/api/...` (same-origin BFF). Do not call client `NEXT_PUBLIC_*` external backend URL ([`bff-core.mdc`](../../../../rules/frontend/bff-core/bff-core.mdc)).
- `useApi` on `!res.ok` **throws payload**, not `Error` with `response.statusText` — see [`api.md`](./api.md).
- Form toast / banner: **`getPublicClientErrorMessage(err)`** (`src/utils/publicClientError.ts`) — not raw transport text.
- **422:** first field message — `err.data?.errors?.[fieldName]?.[0]`; general text — `getPublicClientErrorMessage(err)` or `data.message`.
- **401 / 403:** redirect or message in **page / store** `catch` (login pattern: `authStore` + `getPublicClientErrorMessage`), not global App Router interceptor.

```typescript
import { getPublicClientErrorMessage } from "@/utils/publicClientError";
import type { ApiErrorPayload } from "@/hooks/useApi";

function readFieldErrors(err: unknown): Record<string, string[]> {
  if (!err || typeof err !== "object") return {};
  const data = (err as ApiErrorPayload).data;
  const errors = data && "errors" in data ? data.errors : undefined;
  if (!errors || typeof errors !== "object" || Array.isArray(errors)) return {};
  return errors as Record<string, string[]>;
}

try {
  await api.post("/api/auth/login", payload);
} catch (err) {
  setSubmitError(getPublicClientErrorMessage(err, "Не удалось войти"));
  setFieldErrors(readFieldErrors(err));
}
```

Status behavior aligned with BFF mapper — table in `api-error-contract.md`.

## RSC and Server Actions

- Direct `fetch(process.env.API_URL)` in RSC is allowed **only** without secrets in response and per team policy; otherwise own `/api/*`.
- Errors for UI from Server Actions — same public JSON / serializable `{ statusCode, message, errors? }`, do not throw raw upstream.

## Tests

- Unit: `src/lib/bff/upstream-proxy.spec.ts` — `toPublicUpstreamMessage`, leak-check, **422 → errors**.
- **Do not** import `app/api/**/route.ts` in Vitest for error text — [`testing-seams.md`](../../../../rules/frontend/testing-core/references/testing-seams.md); handler — `tests/integration/` or e2e.

## Dropped from agentic `nuxt-errors`

| Agentic | Next canon |
|---------|----------------|
| `ValidationError`, typed layer imports | JSON contract + `NextResponse.json` / `errors` |
| `app.config.errorHandlers` / ofetch interceptors | Local `catch` + `getPublicClientErrorMessage` |
| `mapToFormErrors()`, typed 409/429 classes | Status + contract; branches in composable/page if needed |
| `useHandleActionError` + flash | `AppToast` / uiStore in feature |
| Global `useErrorHandler` | Explicit handling in action / store |
| Nest-only coupling | Generic upstream map + optional adapters in pure utils |