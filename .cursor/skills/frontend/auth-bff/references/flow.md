# Authorization flow (BFF + Pinia)

No Sanctum, no permission middleware. Secrets and upstream — server only ([`bff-core.mdc`](../../../../rules/frontend/bff-core/bff-core.mdc)).

## Overview

```mermaid
sequenceDiagram
	participant UI as Page / component
	participant Pinia as useAuthStore
	participant BFF as Nitro /api
	participant API as Nest / backend

	UI->>Pinia: login(credentials)
	Pinia->>BFF: POST /api/auth/login
	BFF->>API: POST /auth/login (server env URL)
	API-->>BFF: user + tokens / Set-Cookie
	BFF-->>Pinia: { user, tokens } (public JSON)
	Pinia->>Pinia: setAuth(user, accessToken)
	Pinia-->>UI: resolve
	UI->>UI: navigateTo("/")
```

## Login

1. User submits form on `/login`.
2. Client validation; on fail — field errors, no request.
3. `await useAuthStore().login({ email, password })`:
   - HTTP only to **`/api/auth/login`** (same origin).
4. BFF:
   - validates body or proxies to Nest;
   - on `!ok` — `logUpstreamProxyError` + `createError` with short `message` (401 → “Authorization required.”);
   - on 422 — normalized `errors` ([`api-error-contract.md`](../../../../rules/frontend/public-api-errors/references/api-error-contract.md)).
5. Store puts `user` and `accessToken` in memory.
6. UI: success toast (optional) → `navigateTo("/")` or `returnUrl`.

### Login form errors

| HTTP | UI |
|------|-----|
| 400 | `getPublicClientErrorMessage` or BFF text |
| 401 | same; do not show method/URL from `$fetch` |
| 422 | `message` + bind `errors` to fields |
| 5xx | default “Service temporarily unavailable…” |

```typescript
import { getPublicClientErrorMessage } from "~/utils/publicClientError";

try {
	await auth.login(credentials);
} catch (err: unknown) {
	serverError.value = getPublicClientErrorMessage(
		err,
		"Could not sign in. Check your credentials.",
	);
}
```

## Logout

1. UI calls `auth.logout()` (and if needed `await $fetch("/api/auth/logout", { method: "POST" })` before clearing state).
2. BFF tells upstream to end session / clear httpOnly cookie.
3. Pinia: `user = null`, `accessToken = null`.
4. `navigateTo("/")` or `/login`.

Order “BFF first, then clear” matters if cookie is cleared only via server route.

## Route protection (middleware)

```mermaid
flowchart LR
	A[navigation] --> B{auth.isAuthenticated?}
	B -->|yes| C[render page]
	B -->|no| D{path === /login?}
	D -->|yes| C
	D -->|no| E[navigateTo /login]
```

- Middleware: `app/middleware/auth.ts`, name `"auth"`.
- Page: `definePageMeta({ middleware: "auth" })`.
- Criterion: getter `isAuthenticated` (in template — presence of `accessToken`).

For SSR: if token is only in cookie and not in Pinia on first paint — separately plan `GET /api/auth/me` in plugin (outside minimal skill scope; do not duplicate Sanctum `init`).

## Authorized API request

1. Composable / `useApi` adds header or relies on cookie — per Nest agreement.
2. Request to `/api/...` → BFF → upstream.
3. Response **401**:
   - BFF: public “Authorization required.”
   - Client: clear auth store, redirect to `/login`, message via `getPublicClientErrorMessage`.

Do not redirect from middleware to `/` without a login page — template default redirects to `/` until `/login` exists; new projects should go to `/login` immediately.

## What we do not port from agentic `nuxt-auth`

| Dropped | Reason |
|-----------|---------|
| `nuxt-auth-sanctum`, CSRF cookie flow | Laravel / different stack |
| `useSanctumAuth`, plugin `sanctum:login` | replaced with Pinia + BFF |
| `permissions` in `definePageMeta`, `usePermissions` | string RBAC — not in template |
| `useUser` + hydrate models | Pinia `user` directly |
| Session watcher / Slideovers / Nuxt UI login | not in UI kit |
| Permission constants from Laravel | not our contract |

## Ideas we keep

| Idea | Canonical |
|------|--------|
| Login page + redirect if already auth | `login.vue` pattern |
| Logout clears user state | `useAuthStore.logout` |
| Page guard | named middleware `auth` |
| Guest vs auth redirects | explicit `navigateTo` in middleware and login |
| Safe login errors | `public-api-errors` + `getPublicClientErrorMessage` |
| Same-origin API | `bff-core` + `/api/auth/*` |