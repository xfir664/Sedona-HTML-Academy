# Shared state across routes

When form data, navigation context, or other state must **survive page transitions**, store it in `useState`. Put the composable in `app/composables/` and call it from any page or layout.

## Rule 1: `useState` for SSR-safe shared state

`useState(key, init)` — Nuxt’s key reactive primitive: one key → one ref for all callers. On the server, state is **per request** (no leak between users); on the client — shared for the whole app.

```typescript
// app/composables/useCheckoutFlow.ts
interface CheckoutFlow {
	name: string;
	email: string;
}

function emptyCheckout(): CheckoutFlow {
	return { name: "", email: "" };
}

export function useCheckoutFlow() {
	const data = useState<CheckoutFlow>("checkout-flow", emptyCheckout);

	function reset() {
		data.value = emptyCheckout();
	}

	return { data, reset };
}
```

**Do not use module-scope `ref` as a “singleton”:**

```typescript
// ❌ module-level ref — on SSR state leaks between requests
const data = ref<CheckoutFlow>(emptyCheckout());

export function useCheckoutFlow() {
	return { data };
}
```

On the server one user could get another user’s data in HTML. On the client such code “accidentally” works, but that is SPA without an explicit choice. Default — `useState`; module-scope `ref` only with a measured reason (usually none).

**`init` must be a function, not a value.** `useState("key", emptyCheckout)` calls `emptyCheckout()` lazily, once per request. `useState("key", emptyCheckout())` runs at module load and shares one object between requests — same leak.

---

## Rule 2: flow step from route, not an internal counter

If step / tab / phase is in the URL, derive it from `route.path` or `route.params`. Do not duplicate with a parallel `currentStep`.

```typescript
const STEPS = ["profile", "review", "done"] as const;

export function useCheckoutStep() {
	const route = useRoute();

	const slug = computed(
		() => route.path.split("/").filter(Boolean).pop() ?? STEPS[0]
	);
	const index = computed(() =>
		STEPS.indexOf(slug.value as (typeof STEPS)[number])
	);

	return { slug, index, total: STEPS.length };
}
```

Why:

- **Deep links.** Visiting `/checkout/review` shows the “review” step immediately.
- **Back/forward.** Browser navigation and “next step” stay aligned — one source of truth.
- **Less coupling.** Re-render follows route change, without extra `watch`.

`navigateTo("/checkout/review")` or `router.push(...)` **is** the step transition. Do not manually sync a separate ref with the URL.

Step data stays in `useState` (rule 1); the route only defines **which** step is active.

---

## Rule 3: `submit()` in composable does not own button `loading`

If the composable exposes `submit()`, **do not** toggle `loading` inside if the UI already does via `:disabled` / spinner on the button — states will conflict.

```typescript
// composable
async function submit() {
	submitError.value = "";
	try {
		const { post } = useApi();
		await post("/api/checkout", data.value);
		await navigateTo("/checkout/thanks");
	} catch (err) {
		submitError.value = getPublicClientErrorMessage(err);
	}
}
```

```vue
<!-- page / component -->
<UiButton :disabled="loading" @click="onSubmit">
	{{ loading ? "Отправка…" : "Отправить" }}
</UiButton>

<script setup lang="ts">
const loading = ref(false);

async function onSubmit() {
	if (loading.value) return;
	loading.value = true;
	try {
		await submit();
	} finally {
		loading.value = false;
	}
}
</script>
```

`loading` on the caller side. The composable finishes or sets `submitError`.

Side effects inside `submit()` (`navigateTo`, `reset()`, token clear) are fine — part of the submit scenario, not button UI.

---

## Rule 4: API error messages

For `useApi()` / `$fetch` do not show raw `err.message` (often «Bad Request» or URL). In the template — `getPublicClientErrorMessage` from `~/utils/publicClientError`; for form fields on **422** — parse `errors` per Nest/BFF contract.

```typescript
import { getPublicClientErrorMessage } from "~/utils/publicClientError";

catch (err) {
	submitError.value = getPublicClientErrorMessage(err);
}
```

Details: [`api-error-contract.md`](../../../../rules/frontend/public-api-errors/references/api-error-contract.md) (util).

---

## Rule 5: multiple `useState` keys when lifetime differs

One composable may hold several `useState`:

```typescript
const data = useState<CheckoutFlow>("checkout-flow", emptyCheckout);
const submitState = useState("checkout-submit", () => ({
	loading: false,
	error: "",
}));
const uiState = useState("checkout-ui", () => ({
	visitedSteps: [] as string[],
}));
```

Split when:

- `reset()` should clear not everything;
- part of state is UI-only and not in the payload;
- parts have different reset triggers (modal closed vs successful submit).

Two–three keys is normal. Five or more — signal to split the composable.

---

## Reset

```typescript
function emptyCheckout(): CheckoutFlow {
	return { name: "", email: "" };
}

const data = useState<CheckoutFlow>("checkout-flow", emptyCheckout);

function reset() {
	data.value = emptyCheckout();
}
```

`emptyCheckout()` returns a new object each time — fewer shared-reference bugs on nested arrays.

Pass `emptyCheckout` without `()` to `useState` so init stays lazy.

---

## When to use this pattern vs not

Use when:

- state survives page transitions (multi-step flow, navigation context);
- shared state between page and layout;
- state between components without prop drilling.

Do not use when:

- form on one page — `reactive({ ... })` in the component is enough;
- server data — `useFetch` / `useApiFetch` / `useAsyncData` already cache by key;
- global domain (user, session) — **Pinia** (`useAuthStore`, etc.); theme — `useTheme()`.

---

## Related

- **[composables.md](./composables.md)** — naming, SSR, API wrappers
- **[create-composable/SKILL.md](../../create-composable/SKILL.md)** — new composable checklist
- **[create-page/SKILL.md](../../create-page/SKILL.md)** — routes and `definePageMeta` for steps in URL
- **[forms-shared-schema.md](../../forms-validation/references/forms-shared-schema.md)** — public forms on top of flow composable