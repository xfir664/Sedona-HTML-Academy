---
name: create-composable
description: Create a new composable (hook) for a Nuxt project with typing and reactivity. Use when you need a composable, hook, reusable logic, API wrapper, or utility with reactive state.
---

# Creating a composable

## File

Composables live in `app/composables/`. Nuxt auto-imports them by name.

File name: `useSomething.ts`. Export: `export function useSomething()`.

## Template

```typescript
// ============================================================================
// useSomething — short description.
//
// Usage:
//   const { data, isLoading } = useSomething();
// ============================================================================

export function useSomething() {
	const data = ref<string | null>(null);
	const isLoading = ref(false);
	const error = ref<string | null>(null);

	async function fetch() {
		isLoading.value = true;
		error.value = null;
		try {
			const { get } = useApi();
			data.value = await get<string>("/endpoint");
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Unknown error";
		} finally {
			isLoading.value = false;
		}
	}

	return { data, isLoading, error, fetch };
}
```

## Principles

1. **Name** starts with `use`.
2. **Export** — named function (not `default`).
3. **Reactivity** — `ref`, `computed`, `watch` from Vue.
4. **SSR** — check `import.meta.client` before `window`, `document`, `localStorage`.
5. **Cleanup** — `onUnmounted()` for event listeners and timers.
6. **Typing** — generic parameters for reusable composables.

## SSR-safe pattern

```typescript
export function useWindowSize() {
	const width = ref(0);
	const height = ref(0);

	function update() {
		width.value = window.innerWidth;
		height.value = window.innerHeight;
	}

	if (import.meta.client) {
		update();
		window.addEventListener("resize", update);
		onUnmounted(() => window.removeEventListener("resize", update));
	}

	return { width, height };
}
```

## Existing composables

Compare with `app/composables/` in the project — full table in [composables.md](../nuxt-rules/references/composables.md#composables-in-the-reference-nuxt-layout).

- `useApi()` — HTTP (`get`, `post`, `put`, `patch`, `del`)
- `useApiFetch()` — SSR-friendly fetch
- `useTheme()` — theme (`toggleTheme`, `setTheme`, `isDark`)
- `useFormValidation()` — form validation (required, minLength, maxLength, email, pattern)
- `useIntersectionObserver()` — element visibility (lazy-loading)

## Shared state and multi-step flows

If composable holds data **across pages** or wizard steps — see [multi-step-state.md](../nuxt-rules/references/multi-step-state.md).

Brief:

- `useState('stable-key', initFn)` — yes; module-scope `ref` as singleton — no (SSR leak).
- `initFn` — function (`emptyFlow` or `() => ({ ... })`), not call result at module declaration.
- Step in URL — from `useRoute()`, not duplicate `currentStep`.
- Submit errors — `getPublicClientErrorMessage`, not raw `FetchError.message`.

## Checklist

- [ ] File `app/composables/useName.ts`
- [ ] Function `export function useName()`
- [ ] Comment with description and usage example
- [ ] SSR-safe (`import.meta.client` for `window` / `document` / `localStorage`)
- [ ] Cleanup in `onUnmounted` if needed
- [ ] Returns object with reactive data and methods
- [ ] Shared across routes → `useState` + [multi-step-state.md](../nuxt-rules/references/multi-step-state.md); step from URL → `useRoute`, not `currentStep`