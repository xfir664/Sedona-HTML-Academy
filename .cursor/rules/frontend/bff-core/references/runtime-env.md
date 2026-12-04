# Runtime config and env (BFF)

Config flow for same-origin BFF. Stack details — `nuxt-project.mdc` / `next-project.mdc`; here — **public vs private boundaries**.

## Nuxt

| Type | Where | Example | In client bundle? |
|-----|-----|--------|------------------|
| Private | `runtimeConfig` (no `public`) | `fastApiUrl`, API keys | No |
| Public | `runtimeConfig.public` | `apiUrl` for same-origin `/api` | Yes (SSR + client) |
| Env | `.env` | `NUXT_*` → `runtimeConfig` in `nuxt.config.ts` | Depends on key |

BFF reads **private** upstream URL; browser knows only `/api/...`.

## Next

| Type | Where | Example | In client bundle? |
|-----|-----|--------|------------------|
| Private | server only | `process.env.API_URL` in `route.ts` / RSC | No |
| Public | `NEXT_PUBLIC_*` | `NEXT_PUBLIC_API_URL` if client hits BFF on same origin — often empty base | Yes |
| Secret | no prefix | `DATABASE_URL`, Stripe secret | Server only |

Route Handler / Server Action — private env. Client Component — only `NEXT_PUBLIC_*` or props from server.

## Forbidden

- ❌ Upstream Nest URL in `NEXT_PUBLIC_*` or `runtimeConfig.public` (unless it is a public CDN)
- ❌ Secrets in `.env.example` with real values
- ❌ Private `process.env` in `"use client"` modules

## New BFF checklist

- [ ] Upstream URL only private env / private `runtimeConfig`
- [ ] Client: relative `/api/...`
- [ ] See [`bff-core.mdc`](../bff-core.mdc)