# App Router — structure and file conventions

## Versions and breaking changes (upstream claude `nextjs`, adapted)

- **Next 15+:** in Server Components `params` and `searchParams` on `page` / `layout` are **Promise**; in types and body — `await params` / `await searchParams` (see dynamic page example in § below).
- **Cache Components / `use cache`** — optional on newer versions; base Next.js app need not migrate all pages at once.
- **Route protection:** template uses root or segment **`middleware.ts`** (cookie/session, MobX-agnostic). Vendor Next 16 may mention rename toward `proxy.ts` — **do not** copy blindly: stay on `middleware.ts` until template explicitly updates.
- **UI state:** MobX stores in client islands; server data — fetch in RSC / Route Handlers, do not duplicate in global client store without need (→ [`state.md`](state.md)).

## Special files

In any `src/app/<route>/` directory:

| File            | Purpose                                                    |
| --------------- | ------------------------------------------------------------- |
| `page.tsx`      | Page UI (publicly accessible route)                       |
| `layout.tsx`    | Layout for this directory and children                        |
| `loading.tsx`   | UI while loading (Suspense boundary)                      |
| `error.tsx`     | Error boundary (Client Component, must have `"use client"`) |
| `not-found.tsx` | UI for 404 from this branch                                      |
| `route.ts`      | API endpoint (instead of `page.tsx`)                              |
| `template.tsx`  | Like layout but recreated on each navigation              |

## Routing

```
src/app/
├── page.tsx                      → /
├── products/
│   ├── page.tsx                  → /products
│   ├── [id]/
│   │   └── page.tsx              → /products/:id
│   └── [category]/
│       └── [slug]/
│           └── page.tsx          → /products/:category/:slug
├── (marketing)/                  ← route group (not in URL)
│   ├── about/page.tsx            → /about
│   └── contact/page.tsx          → /contact
└── dashboard/
    ├── layout.tsx                ← layout for /dashboard/*
    ├── page.tsx                  → /dashboard
    └── settings/
        └── page.tsx              → /dashboard/settings
```

## Root layout

`src/app/layout.tsx` — **required**:

```tsx
import type { Metadata } from "next";
import "@/assets/styles/globals.scss";
import { AppHeader } from "@/components/Layout/AppHeader/AppHeader";
import { AppFooter } from "@/components/Layout/AppFooter/AppFooter";
import { AppToast } from "@/components/State/AppToast/AppToast";

export const metadata: Metadata = {
	title: { default: "Сайт", template: "%s — Сайт" },
	description: "Описание сайта",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="ru">
			<body>
				<AppHeader />
				<main>{children}</main>
				<AppFooter />
				<AppToast />
			</body>
		</html>
	);
}
```

## Thin page (list / detail)

`src/app/` page — thin layer: **metadata**, markup, Layout + domain components. Fetch, filters, pagination — server-only `lib/server/*`, MobX store or client hooks on leaves.

| On `page.tsx` | In `lib/server/*` / components |
|---------------|--------------------------------|
| `metadata` / `generateMetadata` | fetch, `cache()`, errors |
| `await params` / `searchParams` | list/detail business logic |
| SCSS module, UI skeleton | table/cards in `components/{Domain}/` |

Do not bloat file: if logic exceeds ~30–40 lines — extract `getItemList` / `getItemById` and reuse in `generateMetadata` and `page`.

### Route naming

| File | URL |
|------|-----|
| `products/page.tsx` | `/products` (list) |
| `products/[id]/page.tsx` | `/products/:id` (detail) |
| `users/[id]/edit/page.tsx` | `/users/:id/edit` |

### List page (public catalog)

```tsx
// src/app/products/page.tsx
import type { Metadata } from "next";
import styles from "./page.module.scss";
import { ProductsList } from "@/components/Products/ProductsList/ProductsList";
import { getProducts } from "@/lib/server/products";

export const metadata: Metadata = {
	title: "Товары",
	description: "Каталог товаров",
	openGraph: {
		title: "Товары",
		description: "Каталог товаров",
		images: ["/og/products.png"],
	},
};

export default async function ProductsPage() {
	const products = await getProducts();

	return (
		<div className={styles["products"]}>
			<h1 className={styles["products__title"]}>Товары</h1>
			<ProductsList products={products} />
		</div>
	);
}
```

Query filters — read `searchParams` (Promise), URL updates on client (`useRouter` + `replace`), filter logic in hook/composable.

### Detail page

```tsx
// src/app/products/[id]/page.tsx
import { notFound } from "next/navigation";
import { ProductDetails } from "@/components/Products/ProductDetails/ProductDetails";
import { getProductById } from "@/lib/server/products";

type PageProps = {
	params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps) {
	const { id } = await params;
	const product = await getProductById(id);
	if (!product) return { title: "Товар не найден" };
	return {
		title: product.name,
		description: product.description,
		openGraph: {
			title: product.name,
			description: product.description,
			url: `/products/${id}`,
			images: product.imageUrl ? [product.imageUrl] : undefined,
		},
	};
}

export default async function ProductPage({ params }: PageProps) {
	const { id } = await params;
	const product = await getProductById(id);
	if (!product) notFound();

	return <ProductDetails product={product} />;
}
```

Public storefront contacts in body — from **`getSitePublic()`** ([site-public-metadata.mdc](../../../../rules/frontend/site-public-metadata/site-public-metadata.mdc)), not hardcoded in template.

### Protected routes

App Router has no `definePageMeta`. Protection — **`middleware.ts`** (cookie/session) + optional nested `layout` for account. SEO for closed areas usually unnecessary; do not index in sitemap.

## Metadata API

Root `layout.tsx` sets `metadataBase`, `title.template`, default `description` and OG — see **site-public-metadata**. Pages override only differences.

Rules (adapted from `nuxt-pages` / SEO):

- **One title approach per page** — `export const metadata` or `generateMetadata`, do not duplicate with client-only `<title>`.
- **Static marketing pages** — fixed strings in `metadata`; predictable meta per route.
- **Dynamic details** — `generateMetadata` **before** render, with same server fetch as `page` (shared `getXById`).
- **Do not** put SEO in `useEffect` / client-only fetch — meta will not be in HTML response.

### Static metadata

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Товары",
	description: "Каталог товаров",
	openGraph: {
		title: "Товары",
		description: "Каталог товаров",
		images: ["/og/products.png"],
	},
};
```

With `metadataBase` in root layout, `images` paths and `openGraph.url` resolve to absolute URLs.

### Dynamic metadata (`[id]/page.tsx`, Next 15)

`params` — **Promise**, must `await`:

```tsx
import type { Metadata } from "next";
import { getProductById } from "@/lib/server/products";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ id: string }>;
}): Promise<Metadata> {
	const { id } = await params;
	const product = await getProductById(id);
	if (!product) {
		return { title: "Товар не найден" };
	}

	return {
		title: product.name,
		description: product.description,
		openGraph: {
			title: product.name,
			description: product.description,
			url: `/products/${id}`,
		},
	};
}
```

### Server fetch for RSC and `generateMetadata`

- **Preferred:** server-only module with `process.env.API_URL` (upstream) or wrapper over same-origin BFF.
- **Allowed:** `fetch(new URL(\`/api/products/${id}\`, site.url))` — origin from `getSitePublic().url`, not upstream in `NEXT_PUBLIC_*`.
- **Forbidden:** `NEXT_PUBLIC_*` as Nest/external API URL in `generateMetadata` and server loaders.

Deduplicate request between `generateMetadata` and `page`:

```typescript
import { cache } from "react";

export const getProductById = cache(async (id: string) => {
	const res = await fetch(`${process.env.API_URL}/products/${id}`, {
		next: { revalidate: 60 },
	});
	if (!res.ok) return null;
	return res.json();
});
```

### Sitemap / robots / canonical

Without `@nuxtjs/seo`: `public/robots.txt`, `src/app/sitemap.ts`, manual URL list. Private flows (`/login`, account) — exclude. Duplicate paths — redirect in `next.config`, not second page with manual canonical (`alternates.canonical` only if redirect impossible).

### SEO verification

```bash
curl -s https://your-host/products/1 | grep -E '<title>|<meta'
```

Inspect raw response HTML, not only browser DOM.

## Params and searchParams (Next.js 15)

In Next 15 `params` and `searchParams` are **Promise**:

```tsx
import { getProductById } from "@/lib/server/products";

export default async function ProductPage({
	params,
	searchParams,
}: {
	params: Promise<{ id: string }>;
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
	const { id } = await params;
	const { tab } = await searchParams;

	const product = await getProductById(id);

	return <ProductDetails product={product} activeTab={tab} />;
}
```

## Server vs Client Components

### Server Component (default)

- Runs on server
- Can be async
- Access to server-only APIs (fs, db, env without `NEXT_PUBLIC_`)
- **CANNOT**: useState, useEffect, event handlers, browser APIs

```tsx
// src/app/products/page.tsx
import { getProducts } from "@/lib/server/products";

export default async function ProductsPage() {
	const products = await getProducts();

	return (
		<div>
			<h1>Товары</h1>
			<ProductsList products={products} /> {/* client component */}
		</div>
	);
}
```

### Client Component

`"use client"` on first line. Applies to entire file and all imports.

```tsx
"use client";

import { useState } from "react";

export function ProductsList({ products }: Props) {
	const [filter, setFilter] = useState("");
	// useState, useEffect, onClick, MobX observer — all allowed
	return <div>...</div>;
}
```

### When `"use client"` is needed

- React hooks (`useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`)
- Custom hooks using state/effect
- Event handlers (`onClick`, `onChange`)
- MobX `observer()`, `autorun`, store usage
- Browser APIs (`window`, `document`, `localStorage`)
- Context Providers
- Third-party libraries with hooks

### Rule

- **Default to Server Components** — less client JS, faster SSR
- **`"use client"` only on tree leaves** — do not wrap whole app
- **Composition** ([vercel-composition-patterns](https://github.com/vercel-labs/agent-skills/tree/main/skills/composition-patterns)): extract interactivity into small Client leaves; data and layout stay in RSC; see [`react-performance.md`](./react-performance.md)
- **Pass server data to client as props** — do not fetch everything on client

## Route Handlers (API endpoints)

`src/app/api/products/route.ts`:

```typescript
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
	const { searchParams } = new URL(request.url);
	const page = searchParams.get("page") ?? "1";

	const products = await fetchProducts(parseInt(page, 10));

	return NextResponse.json({
		data: products,
		statusCode: 200,
		timestamp: new Date().toISOString(),
	});
}

export async function POST(request: NextRequest) {
	const body = await request.json();
	const product = await createProduct(body);
	return NextResponse.json(product, { status: 201 });
}
```

Methods: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`.

## Loading and Error UI

`src/app/products/loading.tsx`:

```tsx
import { AppLoading } from "@/components/State/AppLoading/AppLoading";

export default function Loading() {
	return <AppLoading />;
}
```

`src/app/products/error.tsx`:

```tsx
"use client";

import { AppError } from "@/components/State/AppError/AppError";

export default function Error({
	error,
	reset,
}: {
	error: Error;
	reset: () => void;
}) {
	return <AppError message={error.message} onRetry={reset} />;
}
```

`src/app/products/not-found.tsx`:

```tsx
import Link from "next/link";

export default function NotFound() {
	return (
		<div>
			<h2>Товар не найден</h2>
			<Link href="/products">Вернуться к каталогу</Link>
		</div>
	);
}
```

## Rules

- ✅ Root `layout.tsx` required with `<html>` and `<body>`
- ✅ `params` and `searchParams` are Promise in Next 15, must `await`
- ✅ Default Server Components, `"use client"` only where needed
- ✅ Metadata API (`metadata` / `generateMetadata`) instead of `next/head` and client-only meta
- ✅ Site defaults and OG base — `getSitePublic()` + `metadataBase` ([site-public-metadata.mdc](../../../../rules/frontend/site-public-metadata/site-public-metadata.mdc))
- ✅ List/detail: shared server fetch for `page` and `generateMetadata` (`cache()`)
- ✅ Route groups `(name)/` for organization without URL impact
- ❌ Do not use `pages/` directory — App Router only
- ❌ Do not wrap everything in `"use client"` — kills RSC benefits
- ❌ Do not fetch in Client Component if Server can — pass props
- ❌ No `useSeoMeta` / Nuxt Unhead — Metadata API only
- ❌ No upstream URL in `NEXT_PUBLIC_*` for server data / `generateMetadata`

## Dropped from agentic `nuxt-pages` / Nuxt canon

| Source | Why not in Next reference |
|----------|----------------------------|
| `useSeoMeta`, `useHead`, getters in setup | Different client/RSC model — Metadata API |
| `@nuxtjs/seo`, `defineOgImage`, `useSchemaOrg` | No package in canon; OG/sitemap manual |
| `definePageMeta` (permissions, layout meta) | `layout.tsx`, `middleware.ts` |
| `useAppHeader` / `useBreadcrumbs`, `features/*` queries | Not in template; MobX + domain components |
| XTable, Sanctum, `routeRules` prerender | Template stack — see Next deploy/config separately |
| Meta only in `onMounted` / `watch` | Anti-pattern; same for client-only Next meta |

Migrated ideas: thin pages, list/detail, static vs dynamic meta, absolute OG, manual sitemap/robots, curl verification, unified site config for storefront.