# useApi — typed HTTP client (BFF / same-origin)

Error policy: [`route-errors.md`](./route-errors.md), [`api-error-contract.md`](../../../../rules/frontend/public-api-errors/references/api-error-contract.md), `getPublicClientErrorMessage` in `src/utils/publicClientError.ts`.

## Principle

Client Components call **their origin** (`/api/...` via Route Handlers), not external backend URL. `useApi` centralizes base URL, optional auth header, typing and **unified error shape** for UI.

## Hook implementation

`src/hooks/useApi.ts`:

```typescript
"use client";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface RequestOptions {
  headers?: Record<string, string>;
  signal?: AbortSignal;
  query?: Record<string, string | number | boolean>;
}

/** Thrown by useApi when !res.ok — not Error with statusText. */
export interface ApiErrorPayload {
  statusCode: number;
  data?: {
    message?: string;
    errors?: Record<string, string[]>;
  };
}

export function useApi() {
  /** Same-origin BFF: relative paths `/api/...` */
  const baseUrl = "";

  async function request<T>(
    method: HttpMethod,
    path: string,
    body?: unknown,
    options: RequestOptions = {}
  ): Promise<T> {
    const qs =
      options.query &&
      "?" +
        new URLSearchParams(
          Object.entries(options.query).reduce<Record<string, string>>(
            (acc, [k, v]) => ({ ...acc, [k]: String(v) }),
            {}
          )
        ).toString();

    const response = await fetch(`${baseUrl}${path}${qs ?? ""}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: options.signal,
    });

    if (!response.ok) {
      let data: ApiErrorPayload["data"];
      try {
        const json = (await response.json()) as Record<string, unknown>;
        data = {
          message:
            typeof json.message === "string" ? json.message : undefined,
          errors:
            json.errors &&
            typeof json.errors === "object" &&
            !Array.isArray(json.errors)
              ? (json.errors as Record<string, string[]>)
              : undefined,
        };
      } catch {
        data = undefined;
      }
      const payload: ApiErrorPayload = { statusCode: response.status, data };
      throw payload;
    }

    return response.json() as Promise<T>;
  }

  return {
    get: <T>(path: string, options?: RequestOptions) =>
      request<T>("GET", path, undefined, options),
    post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
      request<T>("POST", path, body, options),
    put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
      request<T>("PUT", path, body, options),
    patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
      request<T>("PATCH", path, body, options),
    del: <T>(path: string, options?: RequestOptions) =>
      request<T>("DELETE", path, undefined, options),
  };
}
```

### Why not `new Error(response.statusText)`

`statusText` and fetch transport messages are technical noise, not BFF contract. UI uses **`getPublicClientErrorMessage(thrownPayload)`** and on 422 — `data.errors`, not `err.message`.

## Client errors

```typescript
import type { ApiErrorPayload } from "@/hooks/useApi";

/** Keep in `publicClientError.ts` or near form */
export function readFieldErrors(err: unknown): Record<string, string[]> {
  if (!err || typeof err !== "object") return {};
  const data = (err as ApiErrorPayload).data;
  const errors = data?.errors;
  if (!errors || typeof errors !== "object" || Array.isArray(errors)) return {};
  return errors;
}
```

## Usage

### GET with AbortController

```tsx
"use client";

import { useEffect, useState } from "react";
import { useApi } from "@/hooks/useApi";
import type { Product } from "@/types/product";

export function ProductsList() {
  const api = useApi();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    api
      .get<Product[]>("/api/products", { signal: controller.signal })
      .then(setProducts)
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        console.error(err);
      })
      .finally(() => setIsLoading(false));

    return () => controller.abort();
  }, [api]);

  if (isLoading) return <AppLoading />;
  return (
    <div>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
```

### POST / login (store or useApi)

Template pattern: store may throw same `{ statusCode, data }`, page — public text only:

```tsx
"use client";

import { useState } from "react";
import {
  getPublicClientErrorMessage,
  readFieldErrors,
} from "@/utils/publicClientError";
import { authStore } from "@/stores/mobx/authStore";

export function LoginForm() {
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  async function handleSubmit(formData: { email: string; password: string }) {
    setErrorMessage("");
    setFieldErrors({});
    try {
      await authStore.login(formData); // inside — fetch `/api/auth/login`, throw ApiErrorPayload
    } catch (err: unknown) {
      setErrorMessage(
        getPublicClientErrorMessage(err, "Не удалось войти в систему")
      );
      setFieldErrors(readFieldErrors(err));
    }
  }

  return <form onSubmit={...}>...</form>;
}
```

For 422 under field: `fieldErrors.email?.[0]`.

## Server Components — direct fetch

RSC does not use `useApi`. Prefer data via `/api` or server-only env without client leak:

```tsx
// src/app/products/page.tsx (Server Component)
export default async function ProductsPage() {
  const response = await fetch(`${process.env.API_URL}/products`, {
    headers: { "Content-Type": "application/json" },
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    // do not show response.statusText to user — own notFound / error boundary
    throw new Error("products_fetch_failed");
  }

  const products: Product[] = await response.json();
  return <ProductsList initialProducts={products} />;
}
```

### Next.js fetch cache options

```typescript
fetch(url, { cache: "no-store" });
fetch(url, { next: { revalidate: 60 } });
fetch(url, { cache: "force-cache" });
fetch(url, { next: { tags: ["products"] } });
```

## Response types

`src/types/api.ts` — success envelope per backend/BFF agreement. UI errors — contract in `api-error-contract.md` (`statusCode`, `message`, optional `errors`, `code`).

## Rules

- ✅ `useApi` — Client Components only; paths `/api/...`
- ✅ On error — throw `ApiErrorPayload`, UI via `getPublicClientErrorMessage`
- ✅ 422 — `readFieldErrors` / `data.errors`
- ✅ `AbortController` in effects
- ✅ Auth header / cookie — per project policy (often httpOnly cookie without Bearer on client)
- ❌ Raw `fetch` to external backend URL from client bundle
- ❌ `NEXT_PUBLIC_*` upstream URL for data with secrets
- ❌ `err.message` from `Error(statusText)` in toast
- ❌ Parse raw upstream validation on client — only normalized BFF JSON

## See also

- [`route-errors.md`](./route-errors.md) — Route Handler, 422, log vs public JSON
- [`bff-routes.mdc`](../../../../rules/frontend/bff-routes/bff-routes.mdc) — glob for `app/api/**/route.ts`