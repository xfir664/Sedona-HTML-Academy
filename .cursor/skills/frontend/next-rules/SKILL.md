---
name: next-rules
description: Conventions and rules for Next.js 15+ projects using the App Router with React 19, TypeScript strict mode, SCSS Modules per component with global tokens, MobX state management via mobx-react-lite and observer() wrapper, custom useApi hook for fetch, cookie-based auth with middleware, and variant-based UI components. Use when editing .tsx/.ts files in a Next.js project, creating pages or layouts in src/app/, building React components with SCSS Modules, working with MobX stores, setting up middleware or authentication, or when the working directory contains next.config.js/ts or next in dependencies.
---

# Next.js Rules

Core rules for Next.js 15+ with App Router. Details — in `references/`.

## Stack

Next.js 15+ (App Router), React 19, TypeScript strict, SCSS Modules + global tokens, MobX + mobx-react-lite, pnpm.

## Project structure

```
src/
  app/                    — App Router: pages, layouts, loading, error, not-found
    layout.tsx            — root layout
    page.tsx              — /
    <route>/
      page.tsx            — /route
      page.module.scss
      layout.tsx          — nested layout (optional)
  assets/styles/          — global SCSS: _tokens.scss, _dark.scss, mixins/, var.scss
  components/
    UI/MyName/            — reusable UI (MyBtn, MyInput, ...)
    Layout/AppName/       — AppHeader, AppFooter, AppBreadcrumbs
    State/AppName/        — AppLoading, AppError, AppEmpty, AppModal, AppToast
  hooks/                  — useApi, useBreakpoint, useTheme, useFormValidation
  stores/
    mobx/                 — authStore, uiStore
  types/                  — api.ts, ui.ts, user.ts
  utils/                  — debounce, throttle, etc.
middleware.ts             — auth middleware for protected routes
raw/                      — raw assets → scripts → public/
```

## Path alias

`@/` → `src/`:

```typescript
import { MyBtn } from "@/components/UI/MyBtn/MyBtn";
import { useApi } from "@/hooks/useApi";
import { authStore } from "@/stores/mobx/authStore";
```

## App Router

### Page

```
src/app/products/page.tsx
src/app/products/page.module.scss
```

```tsx
import styles from "./page.module.scss";

export const metadata = {
	title: "Products",
	description: "Product catalog",
};

export default function ProductsPage() {
	return (
		<div className={styles["products"]}>
			<h1 className={styles["products__title"]}>Products</h1>
		</div>
	);
}
```

### Nested layout

```
src/app/dashboard/layout.tsx
src/app/dashboard/page.tsx
src/app/dashboard/settings/page.tsx
```

```tsx
export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className={styles["dashboard"]}>
			<Sidebar />
			<main>{children}</main>
		</div>
	);
}
```

### Dynamic routes

- `[id]/page.tsx` — `/users/123`
- `[...slug]/page.tsx` — catch-all
- `[[...slug]]/page.tsx` — optional catch-all

More: `references/app-router.md`

## Components

- **UI**: prefix `My` (`MyBtn`, `MyInput`) — in `src/components/UI/MyName/`
- **Layout**: prefix `App` (`AppHeader`, `AppFooter`)
- **State**: prefix `App` (`AppLoading`, `AppError`, `AppEmpty`, `AppModal`, `AppToast`)
- **Line limits**: 350 per file, 20 per function

### Directory structure

```
MyBtn/
├── MyBtn.tsx               ← component
├── MyBtn.module.scss       ← BEM styles
└── _myBtn.config.scss      ← SCSS variant map (optional)
```

### BEM in SCSS Modules

```tsx
import styles from "./MyBtn.module.scss";

export function MyBtn({ variant = "base", children }: MyBtnProps) {
	return (
		<button className={`${styles["my-btn"]} ${styles[`my-btn--${variant}`]}`}>
			{children}
		</button>
	);
}
```

```scss
// MyBtn.module.scss
.my-btn {
	padding: var(--spacing-sm) var(--spacing-md);

	&__icon {
		margin-right: var(--spacing-xs);
	}

	&--primary {
		background: var(--c-primary);
	}
}
```

## MobX — state management

All reactive components **must** wrap in `observer()`:

```tsx
"use client";

import { observer } from "mobx-react-lite";
import { authStore } from "@/stores/mobx/authStore";

export const UserProfile = observer(function UserProfile() {
	if (!authStore.isAuthenticated) return null;

	return <div>{authStore.user?.name}</div>;
});
```

More: `references/state.md` (state ownership: server vs MobX, persistence, testing).

## API via useApi

```tsx
"use client";

import { useApi } from "@/hooks/useApi";

export function ProductsList() {
	const api = useApi();
	const [products, setProducts] = useState<Product[]>([]);

	useEffect(() => {
		api.get<Product[]>("/products").then(setProducts);
	}, []);

	// ...
}
```

More: `references/api.md`

## Auth via middleware

Root `middleware.ts` checks `accessToken` cookie for protected routes:

```typescript
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
	const token = request.cookies.get("accessToken")?.value;
	if (!token) {
		return NextResponse.redirect(new URL("/login", request.url));
	}
	return NextResponse.next();
}

export const config = {
	matcher: ["/dashboard/:path*", "/profile/:path*", "/settings/:path*"],
};
```

More: `references/auth.md`

## Server vs Client Components

- **Default** — Server Component (no interactivity, may be async)
- **`"use client"`** first line — Client Component (hooks, event handlers, MobX `observer`, `useState`, `useEffect`)

```tsx
// Server component (default) — may be async, uses fetch
export default async function ProductsPage() {
	const products = await fetch("https://api.example.com/products").then(r =>
		r.json()
	);
	return <ProductsList initialProducts={products} />;
}

// Client component — needs "use client"
("use client");
export function ProductsList({ initialProducts }: Props) {
	const [products, setProducts] = useState(initialProducts);
	// ...
}
```

## Environment Variables

- **Public** (browser): prefix `NEXT_PUBLIC_*` — `process.env.NEXT_PUBLIC_API_URL`
- **Private** (server only): no prefix — `process.env.DATABASE_URL`

```typescript
// ✅ in client component
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// ❌ will not work in client component
const dbUrl = process.env.DATABASE_URL;
```

### `.env.example` (repository)

**`.env.example`** in Git — **variable names and explanations**, not working config: **no** secrets, production keys, private URLs, or “live” ports/hosts if team keeps them in personal `.env`. Example has comments and empty/neutral values; developer copies to **`.env`**. Browser-public — only **`NEXT_PUBLIC_`** prefix.

## Styles — global tokens + modules

- **Global** (`src/assets/styles/`): `_tokens.scss`, `_dark.scss`, `var.scss`, `mixins/`
- **Local** (per-component): `Component.module.scss` with BEM

Colors/spacing/radii — only via CSS Custom Properties from `_tokens.scss`:

```scss
.my-btn {
	padding: var(--spacing-sm) var(--spacing-md);
	background: var(--c-primary);
	border-radius: var(--radius-md);
}
```

## Key prohibitions

- ❌ Forget `"use client"` where hooks/events/MobX needed
- ❌ Forget `observer()` around component using MobX store
- ❌ Use `process.env.DATABASE_URL` in client component (undefined)
- ❌ **Secrets, production URLs, API keys in `.env.example`** (Git file — descriptions and safe values only)
- ❌ Import server-only code (`"server-only"`) in client components
- ❌ Hardcode `fetch` instead of `useApi`
- ❌ Hardcode colors/spacing in SCSS instead of tokens
- ❌ Global CSS (without modules) except `src/assets/styles/`

## See also

- `references/app-router.md` — App Router, list/detail, metadata / `generateMetadata`
- `references/react-performance.md` — RSC waterfalls, bundle (vercel-react-best-practices summary)
- `references/route-errors.md` — Route Handler BFF, 422, log vs public JSON
- `references/testing-tiers.md` — unit / RTL / integration / Playwright; seams → util
- `references/state.md` — MobX stores, observer, patterns
- `references/api.md` — `useApi`, same-origin `/api`, client errors
- `references/auth.md` — cookie auth, middleware, protected routes
- Forms (Zod shared): util skill `forms-validation`, `forms-shared-schema.md`