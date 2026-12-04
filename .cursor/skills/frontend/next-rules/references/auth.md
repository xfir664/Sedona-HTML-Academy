# Auth — cookie-based with middleware

## Principle

- Token stored in `accessToken` cookie (not localStorage — so middleware can read it)
- Root `middleware.ts` checks cookie for protected routes
- Missing token — redirect to `/login`
- On client token also available to MobX store via `document.cookie`

## middleware.ts

File **at project root**, not in `src/`:

```typescript
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Checks accessToken cookie for protected routes.
 * Redirects to /login when token is missing.
 */
export function middleware(request: NextRequest) {
	const token = request.cookies.get("accessToken")?.value;

	if (!token) {
		const loginUrl = new URL("/login", request.url);
		loginUrl.searchParams.set("from", request.nextUrl.pathname);
		return NextResponse.redirect(loginUrl);
	}

	return NextResponse.next();
}

export const config = {
	matcher: [
		"/dashboard/:path*",
		"/profile/:path*",
		"/settings/:path*",
		"/admin/:path*",
	],
};
```

### matcher patterns

```typescript
export const config = {
	matcher: [
		"/dashboard/:path*", // /dashboard and all nested
		"/api/protected/:path*", // API routes can be protected too
		"/((?!api|_next/static|_next/image|favicon.ico).*)", // everything except exclusions
	],
};
```

## Login flow

### Login page

`src/app/login/page.tsx`:

```tsx
import { LoginForm } from "./LoginForm";

export const metadata = { title: "Вход" };

export default function LoginPage() {
	return (
		<div className="login-page">
			<h1>Вход</h1>
			<LoginForm />
		</div>
	);
}
```

### LoginForm — client component

`src/app/login/LoginForm.tsx`:

```tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { observer } from "mobx-react-lite";
import { authStore } from "@/stores/mobx/authStore";

export const LoginForm = observer(function LoginForm() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		try {
			await authStore.login(email, password);
			const from = searchParams.get("from") ?? "/dashboard";
			router.push(from);
		} catch (err) {
			// authStore.error already set
		}
	}

	return (
		<form onSubmit={handleSubmit}>
			<input
				type="email"
				value={email}
				onChange={e => setEmail(e.target.value)}
				required
			/>
			<input
				type="password"
				value={password}
				onChange={e => setPassword(e.target.value)}
				required
			/>
			{authStore.error && <p className="error">{authStore.error}</p>}
			<button type="submit" disabled={authStore.isLoading}>
				{authStore.isLoading ? "Вход..." : "Войти"}
			</button>
		</form>
	);
});
```

## Cookie management

### Set cookie on login

In `authStore.login` after successful server response:

```typescript
async login(email: string, password: string): Promise<void> {
  const { user, token } = await fetch(...).then(r => r.json());

  runInAction(() => {
    this.user = user;
    this.token = token;
  });

  // HttpOnly cookie better set on server via Set-Cookie header,
  // but if needed on client:
  document.cookie = [
    `accessToken=${token}`,
    "path=/",
    "max-age=604800",      // 7 days
    "samesite=lax",
    ...(location.protocol === "https:" ? ["secure"] : []),
  ].join("; ");
}
```

### HttpOnly cookies (safer)

If backend can set `Set-Cookie` with `HttpOnly` — preferred, JS cannot read them (XSS protection). Then client does not store token in MobX and relies on browser sending cookies with `fetch(..., { credentials: "include" })`.

```typescript
// When backend sets HttpOnly cookies
const response = await fetch(url, {
	credentials: "include", // send cookies
});
```

### Logout

```typescript
logout(): void {
  this.user = null;
  this.token = null;
  document.cookie = "accessToken=; path=/; max-age=0";

  // Or request to backend
  // fetch("/api/auth/logout", { method: "POST", credentials: "include" });
}
```

## Protecting Server Components

Middleware protects URL level. In Server Components you can read token:

```tsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
	const cookieStore = await cookies();
	const token = cookieStore.get("accessToken")?.value;

	if (!token) redirect("/login");

	const user = await fetch(`${process.env.API_URL}/me`, {
		headers: { Authorization: `Bearer ${token}` },
	}).then(r => r.json());

	return <Dashboard user={user} />;
}
```

## Route Handlers — auth

In `src/app/api/*/route.ts`:

```typescript
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
	const cookieStore = await cookies();
	const token = cookieStore.get("accessToken")?.value;

	if (!token) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	// ... logic
}
```

## Rules

- ✅ `middleware.ts` at project root (not `src/middleware.ts`)
- ✅ `matcher` limits protected routes
- ✅ Pass `from` via query for post-login redirect
- ✅ HttpOnly cookies preferred when backend allows
- ✅ `credentials: "include"` on fetch with HttpOnly cookies
- ✅ Server Component guard via `cookies()` + `redirect()`
- ❌ Token in localStorage — middleware cannot see it
- ❌ Manual token check in every component — use middleware
- ❌ Store passwords in MobX — only token and user profile