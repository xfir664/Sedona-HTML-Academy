# Shared schema: client + BFF

Pattern for public and authenticated forms: **one validation schema** on the client (UX) and on the server (source of truth).

Same-origin: the browser only calls **`/api/*`** on its origin; secrets and upstream live in the BFF ([`bff-core.mdc`](../../../../rules/frontend/bff-core/bff-core.mdc)).

## Location

| Stack | Path (example) |
|------|----------------|
| Nuxt | `shared/schemas/` or `app/utils/schemas/` — import in both Vue and `server/api/*` |
| Next | `src/lib/schemas/` — `'use client'` form + `src/app/api/**/route.ts` (or Server Action) |

Use Zod (or equivalent with `.safeParse`).

## Two schema levels

```typescript
import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(200),
});

// Server: form + bot-defence / derived fields
export const contactPayloadSchema = contactFormSchema.extend({
  website: z.string().max(200).optional().default(""), // honeypot
});

export type ContactForm = z.infer<typeof contactFormSchema>;
export type ContactPayload = z.infer<typeof contactPayloadSchema>;
```

- **Form schema** — UI fields; client-side validate before submit.
- **Payload schema** — what the BFF accepts; extends form (honeypot, captcha token).

## Multi-step

Each step — `formSchema.pick({ fieldA: true, … })` so fields from another step do not show errors.

## Mapping Zod → 422 `errors`

Extract to a **pure function** (`src/lib/validation/` or `server/utils/`), unit test — do not import `route.ts` / Nitro handler ([`testing-seams.md`](../../../../rules/frontend/testing-core/references/testing-seams.md)).

```typescript
import type { ZodError } from "zod";

/** Flat Record for api-error-contract: key = field path (dot for nested). */
export function zodErrorToFieldErrors(error: ZodError): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.length ? issue.path.join(".") : "_form";
    const msg = issue.message;
    if (!out[key]) out[key] = [];
    if (!out[key].includes(msg)) out[key].push(msg);
  }
  return out;
}

export function publicValidationErrorBody(error: ZodError) {
  return {
    statusCode: 422,
    message: "Проверьте введённые данные.",
    errors: zodErrorToFieldErrors(error),
  };
}
```

On Nitro — `createError({ statusCode: 422, data: publicValidationErrorBody(error) })` or equivalent with the same JSON.

## Server (BFF) — common

```typescript
const parsed = contactPayloadSchema.safeParse(body);
if (!parsed.success) {
  return publicValidationError(parsed.error); // → HTTP 422 + contract JSON
}
```

Rejection order (public forms): honeypot (no details) → **schema 422** → captcha / rate limit → persist. Notifications — `allSettled`; email failure must not break a successful response.

Do not rely on client validation alone.

## Next.js: Route Handler vs Server Action

| Criterion | `app/api/**/route.ts` | Server Action (`'use server'`) |
|----------|------------------------|--------------------------------|
| Transport | JSON request/response, explicit `POST /api/contact` | Function call from form / `useTransition` |
| Client in template | `useApi` / `fetch` same-origin + `getPublicClientErrorMessage` | `useFormState` / manual return value parsing |
| 422 + `errors` | `NextResponse.json(body, { status: 422 })` — **as in contract** | Return `{ ok: false, errors }` without HTTP; UI maps to fields |
| Proxy to Nest | Natural (like rest of BFF) | Possible, but less common for JSON API |

**Default for lead/contact forms:** Route Handler + client `'use client'` + shared schema — consistent with BFF and [`public-api-errors.mdc`](../../../../rules/frontend/public-api-errors/public-api-errors.mdc).

**Server Action (brief):** fits simple server-only submit without a separate REST endpoint; still `contactPayloadSchema.safeParse` on the server. Login/auth in the template — **do not rewrite** to Zod/SA without an explicit request.

### Route Handler (`POST /api/contact`)

```typescript
// src/app/api/contact/route.ts
import { NextResponse } from "next/server";
import { contactPayloadSchema } from "@/lib/schemas/contact";
import { publicValidationErrorBody } from "@/lib/validation/zod-errors";

export async function POST(request: Request) {
  const raw = await request.json().catch(() => null);

  if (typeof raw?.website === "string" && raw.website.trim() !== "") {
    return NextResponse.json({ ok: true, id: "ignored" });
  }

  const parsed = contactPayloadSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(publicValidationErrorBody(parsed.error), { status: 422 });
  }

  // … captcha, rate limit, upstream fetch / persist
  return NextResponse.json({ ok: true, id: "…" });
}
```

### Client (`'use client'`)

```typescript
"use client";

import { useState } from "react";
import { contactFormSchema, type ContactForm } from "@/lib/schemas/contact";
import { getPublicClientErrorMessage } from "@/lib/api-errors"; // as in template
import { zodErrorToFieldErrors } from "@/lib/validation/zod-errors";

export function ContactForm() {
  const [fields, setFields] = useState<ContactForm>({ name: "", email: "" });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [formError, setFormError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const clientParsed = contactFormSchema.safeParse(fields);
    if (!clientParsed.success) {
      setFieldErrors(zodErrorToFieldErrors(clientParsed.error));
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clientParsed.data, website: "" }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 422 && data.errors) {
        setFieldErrors(data.errors as Record<string, string[]>);
        setFormError(data.message ?? null);
        return;
      }
      if (!res.ok) {
        setFormError(getPublicClientErrorMessage({ status: res.status, data }));
        return;
      }
      // success UX
    } catch {
      setFormError(getPublicClientErrorMessage(null));
    }
  }

  // … inputs with fieldErrors.name?.[0] etc.
}
```

Import `zodErrorToFieldErrors` from the same `@/lib/validation/zod-errors` as the BFF (shared).

Prefer the template **`useApi`** wrapper over raw `fetch` if it already parses 422 → `errors`.

## Opt-in: React Hook Form + Zod (Next)

Upstream `react-hook-form-zod`. **Opt-in** — does not replace login flow and is not required for lead forms.

```typescript
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactForm } from "@/lib/schemas/contact";

const { register, handleSubmit, setError, formState: { errors } } = useForm<ContactForm>({
  resolver: zodResolver(contactFormSchema),
});
```

- Submit: `handleSubmit` → `fetch`/`useApi` to `/api/contact` with the same JSON; **422** `data.errors` → `setError` by field keys (or global `setFormError` from contract message).
- Server: only `contactPayloadSchema.safeParse` in Route Handler — do not trust RHF as the only check.
- Multi-step / `useFieldArray` — same `.pick()` / sub-schema; BFF payload is one.

## Nuxt (brief)

Same `contactPayloadSchema` in `server/api/contact.post.ts`: after honeypot — `safeParse` → **422** + `errors` (not 400 with a single `statusMessage`). Nitro details: stack overlay `bff-nitro.mdc` + `nitro-errors.md` in Nuxt canon.

## Client (common)

- `safeParse` before submit; on **422** from BFF — map `errors` to fields (see [`api-error-contract.md`](../../../../rules/frontend/public-api-errors/references/api-error-contract.md)).
- Network and non-422 errors — `getPublicClientErrorMessage`, not raw fetch message.

## Opt-in: spam (public forms)

- Honeypot field: if filled — silent success or 400 without details (project policy).
- IP rate limit on BFF — **429** per contract.
- Captcha — only if already in the project; await token on client before submit.

Do not enable in always-on rules — only when requested.

## Opt-in: coercion

For “dirty” input (URL without `https://`, trim) — `z.preprocess` in schema or a separate plain function before `safeParse` (testable, as in agentic marketing-forms).