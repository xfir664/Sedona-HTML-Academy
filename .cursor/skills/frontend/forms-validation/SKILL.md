---
name: forms-validation
description: Shared Zod (or equivalent) schemas for forms — client and BFF/Nitro/Route Handler validation. Use for new forms, public leads, multi-step, 422 field errors.
---

# Forms validation (shared schema)

Opt-in skill. Details: [`references/forms-shared-schema.md`](references/forms-shared-schema.md).

## When to apply

- New form posting to **same-origin** `/api/*` or (rarely) Server Action
- Same rules needed on client and server
- BFF response with `422` and `errors` for fields ([`api-error-contract.md`](../../../rules/frontend/public-api-errors/references/api-error-contract.md))

## When not to apply

- Simple **login** already covered by template without Zod — do not rewrite without request
- Admin UI with existing `useFormValidation` — follow project stack

## Steps

1. Schema in shared path: Nuxt `shared/schemas/`, Next `src/lib/schemas/` (form + payload).
2. **Client:** `'use client'` / Vue — `safeParse` form schema; submit only to `/api/...` (not Nest URL).
3. **Server BFF:** `safeParse` payload schema; Zod issues → pure `zodErrorToFieldErrors` → **HTTP 422** JSON.
4. Unit test on Zod → `errors` map ([`testing-seams.md`](../../../rules/frontend/testing-core/references/testing-seams.md)).

## Next (default for lead forms)

- **Route Handler** `src/app/api/<name>/route.ts` + `POST` + `NextResponse.json(..., { status: 422 })`.
- Client: `fetch` / `useApi`, parse `data.errors` on 422, else `getPublicClientErrorMessage`.
- **Server Action** — optional for simple forms without REST; same payload schema on server; do not touch login.

More and contact examples: [`forms-shared-schema.md`](references/forms-shared-schema.md) § Next.js.

## Nuxt (brief)

`server/api/*.post.ts`, same shared schema; 422 + `errors` per contract. Overlay: `bff-nitro.mdc`.

## Public forms (optional)

Honeypot + rate limit on BFF; captcha — only if already in project. See reference.

## Opt-in: React Hook Form (Next client)

Only if task explicitly needs RHF — **not** for template login/auth. Same **form schema** + `zodResolver`; submit still to `/api/*` with `safeParse` payload on BFF → **422** `errors`. Details: [`forms-shared-schema.md`](references/forms-shared-schema.md) § RHF.

## Browser QA (awesome `form-testing`)

After form implementation — opt-in [`browser-qa`](../browser-qa/SKILL.md): invalid (fields + 422 `errors`), valid submit, network only `/api/*`.

## Related rules

- [`public-api-errors.mdc`](../../../rules/frontend/public-api-errors/public-api-errors.mdc)
- [`bff-core.mdc`](../../../rules/frontend/bff-core/bff-core.mdc)
- Stack BFF: `bff-routes.mdc` (Next), `bff-nitro.mdc` (Nuxt) — handler details, do not duplicate here