# Nuxt composables

## Naming and location

- File name = composable name: `useAuth.ts` → `export function useAuth()`
- Global (2+ uses): `app/composables/`
- Local (one component only): `ComponentName/scripts/useComponentName.ts`

## Pattern

```typescript
/**
 * Form handling with validation and submit.
 */
export function useFormValidation<T extends Record<string, unknown>>(
	initialValues: T,
	schema: ValidationSchema<T>
) {
	const values = ref<T>({ ...initialValues });
	const errors = ref<Partial<Record<keyof T, string>>>({});
	const isSubmitting = ref(false);

	const isValid = computed(() => Object.keys(errors.value).length === 0);

	function validate(): boolean {
		errors.value = {};
		for (const [key, rule] of Object.entries(schema)) {
			const error = rule(values.value[key as keyof T]);
			if (error) errors.value[key as keyof T] = error;
		}
		return isValid.value;
	}

	function reset() {
		values.value = { ...initialValues };
		errors.value = {};
	}

	return {
		values,
		errors,
		isValid,
		isSubmitting,
		validate,
		reset,
	};
}
```

## Shared state across pages

State that must **survive route changes** (multi-step checkout, wizard, context between page and layout) — via **`useState(key, initFn)`**, not module-level `ref`.

- Stable string key (`'checkout-flow'`).
- Second arg — **init function**: `useState('key', () => ({ ... }))` or named `emptyFlow` without calling `()`.
- Step reflected in URL — derive from **`useRoute()`** (`params` / path segment), not separate `currentStep` synced manually with router.

Full guide (reset, multiple keys, submit/loading, API errors): **[multi-step-state.md](./multi-step-state.md)**.

## SSR safety

Composables run on server and client. Browser-only API must be guarded:

```typescript
export function useLocalStorage<T>(key: string, defaultValue: T) {
	const value = ref<T>(defaultValue);

	if (import.meta.client) {
		const stored = window.localStorage.getItem(key);
		if (stored) value.value = JSON.parse(stored);
	}

	watch(
		value,
		newValue => {
			if (import.meta.client) {
				window.localStorage.setItem(key, JSON.stringify(newValue));
			}
		},
		{ deep: true }
	);

	return value;
}
```

Alternative — `onMounted` (client-only guaranteed):

```typescript
export function useWindowSize() {
	const width = ref(0);
	const height = ref(0);

	onMounted(() => {
		width.value = window.innerWidth;
		height.value = window.innerHeight;

		const handler = () => {
			width.value = window.innerWidth;
			height.value = window.innerHeight;
		};
		window.addEventListener("resize", handler);
		onUnmounted(() => window.removeEventListener("resize", handler));
	});

	return { width, height };
}
```

## API requests

When data is needed at SSR (HTML with data):

```typescript
const { data, pending, error, refresh } = await useFetch<Product[]>(
	"/api/products",
	{ query: { page: 1, perPage: 20 } }
);
```

Client-only requests (after render):

```typescript
const { data, pending } = useLazyFetch<User>("/api/me");
```

Reactive parameters:

```typescript
const query = computed(() => ({ page: currentPage.value }));
const { data } = useFetch("/api/items", { query, watch: [query] });
```

Parallel independent requests on one page — separate `await useFetch` / `useAsyncData` (or `Promise.all` in one `useAsyncData`), not one store “for everything”. Upstream `createUseFetch` wrapper — opt-in; template equivalent — `useApiFetch`.

Hydration and HTML ↔ client mismatch — [`rendering-strategies.md`](rendering-strategies.md); in composable do not touch `window`/`document` without `import.meta.client` / `onMounted` (see § SSR safety).

## useApi / useApiFetch — custom composable

Typical pattern for centralized API:

```typescript
/**
 * Typed HTTP client over $fetch with base URL and token.
 */
export function useApi() {
	const config = useRuntimeConfig();
	const authStore = useAuthStore();

	async function get<T>(
		path: string,
		params?: Record<string, unknown>
	): Promise<T> {
		return await $fetch<T>(path, {
			baseURL: config.public.apiUrl,
			params,
			headers: authStore.token
				? { Authorization: `Bearer ${authStore.token}` }
				: undefined,
		});
	}

	async function post<T>(path: string, body?: unknown): Promise<T> {
		return await $fetch<T>(path, {
			baseURL: config.public.apiUrl,
			method: "POST",
			body,
			headers: authStore.token
				? { Authorization: `Bearer ${authStore.token}` }
				: undefined,
		});
	}

	return { get, post };
}
```

## Composables in the reference Nuxt layout

| File | Export | Purpose |
|------|---------|------------|
| `useApi.ts` | `useApi()` | HTTP: `get`, `post`, `put`, `patch`, `del`; baseURL from `runtimeConfig` |
| `useApi.ts` | `useApiFetch()` | SSR-compatible fetch over `useFetch` |
| `useTheme.ts` | `useTheme()` | Theme: `toggleTheme`, `setTheme`, `isDark` |
| `useFormValidation.ts` | `useFormValidation()` | Local form validation (rules: required, email, …) |
| `useIntersectionObserver.ts` | `useIntersectionObserver()` | Element visibility (lazy-loading) |

Responsive layout — CSS `@media` (`var.scss`, mixins), not a separate JS composable.

## Rules

- **Always return an object**, not destructured values — flexibility when adding fields
- **Do not mutate props** inside composable
- **Use `readonly()`** for internal state that must not change from outside:
  ```typescript
  return { user: readonly(user), login, logout };
  ```
- **Cleanup** in `onUnmounted` for subscriptions, intervals, timers
- **Do not create a one-line composable** — inline in component instead