---
name: bff-proxy
description: BFF in Nuxt Nitro or Next Route Handlers — proxy to upstream without URL leaks or raw response bodies. Use when creating server/api, app/api routes, proxying to Nest/FastAPI, mapping upstream errors.
---

# BFF proxy

Extends [`bff-core.mdc`](../../../rules/frontend/bff-core/bff-core.mdc) and [`public-api-errors.mdc`](../../../rules/frontend/public-api-errors/public-api-errors.mdc).

## When to apply

- New `/api/*` in the same repo that calls an external backend
- Refactoring direct `fetch(backendUrl)` from the client to same-origin BFF

## Steps

1. **Client** — relative path only (`/api/resource`) via `useApi` / `useApiFetch` / `useApi` (Next client).
2. **Secrets** — Nuxt: `useRuntimeConfig()` without `public`; Next: env without `NEXT_PUBLIC_` in handler.
3. **Handler** — `fetch(upstream)`; success → JSON for UI; failure → log full + public `message`.
4. **Utils** — `extractUpstreamMessage`, `toPublicUpstreamMessage`, `logUpstreamProxyError` (or equivalent in `src/lib/`).
5. **Tests** — `*.spec.ts` on pure map (`toPublicUpstreamMessage`, 422 → `errors`); **do not** import handler to assert text. Handler — integration/e2e if needed ([`testing-seams.md`](../../../rules/frontend/testing-core/references/testing-seams.md)).

## Nuxt (brief)

- File: `server/api/<name>.get.ts` / `.post.ts`
- Error: `createError({ statusCode, message })` after `logUpstreamProxyError`
- Project reference: `docs/patterns/bff-proxy.md` when present

## Next (brief)

- File: `src/app/api/<name>/route.ts` — `export async function GET|POST`
- `NextResponse.json({ message }, { status })` on error; log on server
- Client: `getPublicClientErrorMessage` in forms

## Anti-patterns

- ❌ Backend URL in client bundle
- ❌ Passing `await res.text()` upstream body to browser response
- ❌ Unit test importing `route.ts` / `.get.ts` only for mapping — extract map instead

Field contract: [`rules/public-api-errors/references/api-error-contract.md`](../../../rules/frontend/public-api-errors/references/api-error-contract.md).