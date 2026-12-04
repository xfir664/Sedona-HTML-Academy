# MobX — state management in Next.js

Ideas from awesome `react-mobx-cursorrules` (adapted).

## Principles

- All stores — classes with `makeAutoObservable` in `src/stores/mobx/`
- Reactive components **must** wrap in **`observer()`** from `mobx-react-lite` (not `useObserver` as main API)
- Stores — **Client Components only** (have state, cannot run in Server Components)
- Default — **singleton** store via direct import; React Context / Provider — for isolation (see below)

## State ownership

| Data | Where to keep |
|--------|-------------|
| Local UI of one component | `useState` / props in Client Component |
| Shareable navigation (filter in URL) | `searchParams` / dynamic segments |
| **Server state** (lists, SEO, primary fetch) | **Server Components**, `lib/server/*`, async `page.tsx` — **do not** copy into MobX |
| Client refetch on one page | `useApi` / hook + local state; store — if **2+** UI branches share data |
| Form draft / offline cache (explicit) | MobX or hook — only on request |
| Auth, session, global UI (toast, sidebar) | MobX `src/stores/mobx/` |

Do not duplicate RSC/fetch cache in store without intentional editable draft. App Router layers → [`app-router.md`](app-router.md). Static site defaults — not in store → [`site-public-metadata.mdc`](../../../../rules/frontend/site-public-metadata/site-public-metadata.mdc).

## Store structure

`src/stores/mobx/authStore.ts`:

```typescript
import { makeAutoObservable, runInAction } from "mobx";
import type { User } from "@/types/user";

class AuthStore {
	user: User | null = null;
	token: string | null = null;
	isLoading: boolean = false;
	error: string | null = null;

	constructor() {
		makeAutoObservable(this);
		this.hydrate();
	}

	get isAuthenticated(): boolean {
		return this.user !== null && this.token !== null;
	}

	get userName(): string {
		return this.user?.name ?? "Гость";
	}

	/**
	 * Restores state from cookie on init.
	 */
	private hydrate(): void {
		if (typeof window === "undefined") return;
		const token = document.cookie
			.split("; ")
			.find(c => c.startsWith("accessToken="))
			?.split("=")[1];
		if (token) this.token = token;
	}

	async login(email: string, password: string): Promise<void> {
		this.isLoading = true;
		this.error = null;
		try {
			const response = await fetch(
				`${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
				{
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ email, password }),
				}
			);

			if (!response.ok) throw new Error("Ошибка авторизации");

			const { user, token } = await response.json();

			runInAction(() => {
				this.user = user;
				this.token = token;
				document.cookie = `accessToken=${token}; path=/; max-age=604800; samesite=lax`;
			});
		} catch (err) {
			runInAction(() => {
				this.error = err instanceof Error ? err.message : "Unknown error";
			});
			throw err;
		} finally {
			runInAction(() => {
				this.isLoading = false;
			});
		}
	}

	logout(): void {
		this.user = null;
		this.token = null;
		document.cookie = "accessToken=; path=/; max-age=0";
	}
}

export const authStore = new AuthStore();
```

## Usage in components

**Always** `observer()` + `"use client"`:

```tsx
"use client";

import { observer } from "mobx-react-lite";
import { authStore } from "@/stores/mobx/authStore";

export const UserMenu = observer(function UserMenu() {
	if (!authStore.isAuthenticated) {
		return <Link href="/login">Войти</Link>;
	}

	return (
		<div>
			<span>{authStore.userName}</span>
			<button onClick={() => authStore.logout()}>Выйти</button>
		</div>
	);
});
```

## `makeAutoObservable` vs `makeObservable`

- **`makeAutoObservable(this)`** — auto observable fields, action methods, computed getters. **Default.**
- **`makeObservable(this, { ... })`** — explicit config for non-standard fields or inheritance.

## `runInAction`

In async methods after `await` reactive updates must be in `runInAction`:

```typescript
async fetchUser(id: string): Promise<void> {
  this.isLoading = true; // ok — sync at start
  try {
    const user = await api.getUser(id);
    runInAction(() => {
      this.user = user;
    });
  } finally {
    runInAction(() => {
      this.isLoading = false;
    });
  }
}
```

### Strict mode

In client entry (plugin / `"use client"` layout) if needed:

```typescript
import { configure } from "mobx";

configure({ enforceActions: "always" });
```

Any observable mutation **after** `await` without `runInAction` / `@action` warns — reinforces rules above; do not duplicate `configure` in every store.

## Actions and async UI

- Store methods — **actions**; observable mutations only via actions / `runInAction`
- If UI depends on async: explicit `isLoading` / `error` (or `status`), **reset `error` before retry**
- Validate action args (types / Zod) before mutating state
- **Getters / computed** — pure, no I/O; side effects in actions or narrowly via `reaction` (see Persistence)

## Computed values

Getters become `computed` with `makeAutoObservable`:

```typescript
class CartStore {
	items: CartItem[] = [];

	constructor() {
		makeAutoObservable(this);
	}

	get totalPrice(): number {
		return this.items.reduce(
			(sum, item) => sum + item.price * item.quantity,
			0
		);
	}

	get totalCount(): number {
		return this.items.reduce((sum, item) => sum + item.quantity, 0);
	}

	get isEmpty(): boolean {
		return this.items.length === 0;
	}
}
```

## Persistence

- Persist **allowlist** only (theme, sidebar, local UI draft)
- **Do not** persist tokens, raw PII, auth decisions — see [`auth.md`](auth.md)
- `localStorage` / cookies — **untrusted**: validate before critical workflows
- **`reaction` / `autorun`** — sync observable → storage or API; prefer **actions** for business rules

Example with `localStorage`:

```typescript
import { makeAutoObservable, reaction } from "mobx";

class UiStore {
	theme: "light" | "dark" = "light";
	sidebarOpen: boolean = true;

	constructor() {
		makeAutoObservable(this);
		this.hydrate();
		this.setupPersistence();
	}

	private hydrate(): void {
		if (typeof window === "undefined") return;
		const saved = localStorage.getItem("ui-state");
		if (saved) {
			const parsed = JSON.parse(saved);
			this.theme = parsed.theme ?? "light";
			this.sidebarOpen = parsed.sidebarOpen ?? true;
		}
	}

	private setupPersistence(): void {
		if (typeof window === "undefined") return;
		reaction(
			() => ({ theme: this.theme, sidebarOpen: this.sidebarOpen }),
			data => localStorage.setItem("ui-state", JSON.stringify(data))
		);
	}

	toggleTheme(): void {
		this.theme = this.theme === "light" ? "dark" : "light";
	}
}

export const uiStore = new UiStore();
```

## Provider via Context (optional)

For store isolation or SSR-friendly init — Provider:

```tsx
"use client";

import { createContext, useContext } from "react";
import { authStore } from "./authStore";
import { uiStore } from "./uiStore";

const stores = { auth: authStore, ui: uiStore };
const StoresContext = createContext(stores);

export function StoresProvider({ children }: { children: React.ReactNode }) {
	return (
		<StoresContext.Provider value={stores}>{children}</StoresContext.Provider>
	);
}

export function useStores() {
	return useContext(StoresContext);
}
```

Often direct import is enough — MobX singletons work well.

## Testing

- **Store unit tests** — actions, computed, without React where possible
- **Components** with store — behavior and UI; `observer()` is prod pattern, do not assert MobX internals (see [`testing.mdc`](../../../../rules/backend/testing/testing.mdc))
- Between tests — reset state (new store instance, `runInAction` reset, or mock module)

## Common mistakes

### ❌ Forgot `observer()`

```tsx
// ❌ component won't re-render on store change
export function UserMenu() {
	return <div>{authStore.userName}</div>;
}

// ✅
export const UserMenu = observer(function UserMenu() {
	return <div>{authStore.userName}</div>;
});
```

### ❌ Destructuring observable

```tsx
// ❌ loses reactivity
export const Component = observer(function Component() {
	const { user } = authStore;
	return <div>{user?.name}</div>;
});

// ✅ read directly
export const Component = observer(function Component() {
	return <div>{authStore.user?.name}</div>;
});
```

### ❌ Using store in Server Component

```tsx
// ❌ stores are client-only
export default function Page() {
	return <div>{authStore.user?.name}</div>; // undefined on SSR
}

// ✅ extract Client Component
export default function Page() {
	return <UserName />; // "use client" component
}
```

### ❌ Mutating observable outside action after await

```typescript
async loadData(): Promise<void> {
  const data = await api.get("/data");
  this.data = data; // ❌ warning in strict mode
}

// ✅
async loadData(): Promise<void> {
  const data = await api.get("/data");
  runInAction(() => { this.data = data; });
}
```

## Anti-patterns

- ❌ Copy **server/RSC fetch cache** into MobX without explicit client draft / offline
- ❌ Circular store A ↔ B in constructor / getter — compose via actions / computed
- ❌ In observable: DOM nodes, timers, `AbortController` / raw `Response` as long-lived fields
- ❌ Destructuring observable from store in `observer` (see above)
- ❌ `useObserver` instead of `observer()` for new code