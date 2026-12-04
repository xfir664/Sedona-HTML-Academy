---
name: auth-bff
description: Nuxt auth via same-origin BFF (/api), Pinia useAuthStore, route middleware auth, and safe API errors. Use for login/logout, protected pages, Nitro auth handlers, 401/422 on the login form — not Laravel Sanctum or permission strings.
---

# Auth + BFF (Nuxt)

Adaptation of agentic `nuxt-auth` for our stack: **Nest (or mock) behind Nitro BFF**, client only on `/api/*`, state in **Pinia**, guard via **named middleware** `auth`.

Full flow: [`references/flow.md`](references/flow.md).

Related: [`rules/frontend/bff-core/bff-core.mdc`](../../../rules/frontend/bff-core/bff-core.mdc), skill [`bff-proxy`](../../../skills/frontend/bff-proxy/SKILL.md), [`rules/bff-nitro/bff-nitro.mdc`](../../../rules/frontend/bff-nitro/bff-nitro.mdc), [`rules/frontend/public-api-errors/public-api-errors.mdc`](../../../rules/frontend/public-api-errors/public-api-errors.mdc), [`rules/frontend/public-api-errors/references/api-error-contract.md`](../../../rules/frontend/public-api-errors/references/api-error-contract.md), workflow [`create-page`](../create-page/SKILL.md).

## When to apply

- Login page, logout, guest/user redirects
- `definePageMeta({ middleware: "auth" })` for protected sections
- `server/api/auth/*.post.ts` — login/logout/me proxy to upstream
- Login form errors (400/401/422) without leaking transport text

## Do not use in this skill

- `nuxt-auth-sanctum`, `useSanctumAuth`, Sanctum CSRF cookie
- `definePageMeta({ permissions: "..." })`, `usePermissions()`, `can('...')`
- Direct `fetch` to backend URL from the client

## Diagram

```
Browser ── POST /api/auth/login ──▶ Nitro BFF ──▶ Nest /auth/login
         ◀── { user, tokens } ────              (secrets only in server env)

Pinia: user + accessToken in memory; refresh — httpOnly cookie on backend (optional).
Guard: app/middleware/auth.ts → !isAuthenticated → navigateTo("/login" | "/").
```

## Pinia — `useAuthStore`

- File: `app/stores/useAuthStore.ts`, id `"auth"`.
- **Getter** `isAuthenticated`: at minimum `!!accessToken` (or project-agreed user + token pairing).
- **`login`**: `$fetch` / `useApi().post` on **relative** path `/api/auth/login`, then `setAuth(user, accessToken)`.
- **`logout`**: clear `user` and `accessToken`; if needed `POST /api/auth/logout` (BFF clears cookie), then `navigateTo("/")` or `/login`.
- **Do not** store access token in `localStorage` without an explicit project security requirement.

Do **not** swallow errors from `login` in the store — rethrow to the form component.

## Login page

1. `definePageMeta({ layout: "..." })`; if already `isAuthenticated` — `navigateTo("/")`.
2. Client validation (`useFormValidation` or shared Zod — see util forms).
3. `try { await auth.login(...) } catch (err) { ... }`:
   - UI text: `getPublicClientErrorMessage(err, "Could not sign in. Check your credentials.")` from `~/utils/publicClientError`.
   - **401** on login → same public message (“Authorization required.” / form default), not raw `FetchError.message`.
   - **422** → fields from `errors` per [`api-error-contract`](../../../rules/frontend/public-api-errors/references/api-error-contract.md).
4. Success → toast (optional) → `navigateTo` target route.

Reference behavior in template: `app/pages/login.vue`, `docs/patterns/login-form.md` (do not copy Sanctum parts).

## Route middleware `auth`

File: `app/middleware/auth.ts` (middleware name = filename without `.ts`).

```typescript
export default defineNuxtRouteMiddleware(to => {
	const auth = useAuthStore();

	if (!auth.isAuthenticated) {
		if (to.path !== "/login") {
			return navigateTo("/login");
		}
	}
});
```

On a protected page:

```vue
<script setup lang="ts">
definePageMeta({
	middleware: "auth",
});
</script>
```

Global guard — only if intentional: rename to `auth.global.ts`.

## BFF endpoints (Nitro)

| Route | Purpose |
|---------|------------|
| `POST /api/auth/login` | credentials → `{ user, tokens }` or proxy to Nest |
| `POST /api/auth/logout` | reset upstream session/cookie (if any) |
| `GET /api/auth/me` | optional: restore user on SSR/refresh |

Implementation: [`bff-nitro.mdc`](../../../rules/frontend/bff-nitro/bff-nitro.mdc) + skill `bff-proxy`. Mock in template — `server/api/auth/login.post.ts`; in production replace with `fetch(runtimeConfig.*Url + "/auth/login")` with `toPublicUpstreamMessage` / 422 map.

## 401 after login (protected requests)

- BFF returns short `message` (see contract: “Authorization required.”).
- On client in `useApi` / composable: on **401** — `auth.logout()` (or clear state only) and redirect to `/login`, toast via `getPublicClientErrorMessage`, do not parse URL from error.

## Protected page checklist

- [ ] `definePageMeta({ middleware: "auth" })` (or global `auth.global.ts` intentionally)
- [ ] `useAuthStore().isAuthenticated` reflects real session (on SSR — if needed `GET /api/auth/me` in plugin/middleware)
- [ ] Page data — via `/api/...` or composable with BFF, not direct backend URL
- [ ] List/form errors — `getPublicClientErrorMessage`; 401 → logout + login
- [ ] Login/logout handlers in `server/api/` with log full / public JSON
- [ ] Unit tests on error map in `server/utils/`, do not import handler in Vitest for message text

## Template reference (reference)

| File | Role |
|------|------|
| `app/stores/useAuthStore.ts` | login/logout, `isAuthenticated` |
| `app/middleware/auth.ts` | redirect unauthenticated |
| `app/pages/login.vue` | form + `getPublicClientErrorMessage` |
| `server/api/auth/login.post.ts` | mock / replace with BFF proxy |