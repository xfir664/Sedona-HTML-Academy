# Pinia — Composition API (Setup Stores)

In Nuxt templates stores are **Setup Stores**: `defineStore(id, () => { ... })` with `ref` / `computed` / functions, same style as `<script setup>`. SFC — Composition API only: [`vue-component.mdc`](../../../../rules/frontend/vue-component/vue-component.mdc).

Ideas from awesome `vue-pinia-cursorrules` (adapted).

## State ownership

| Data | Where to keep |
|--------|-------------|
| Local UI of one component | `ref` / `computed` in `<script setup>` |
| Shareable navigation (filter in URL) | `route` params / query |
| **Server state** (lists, API details) | `useAsyncData` / `useFetch` / `useApi` — **not** copied into Pinia |
| Form draft / offline cache (explicit) | Pinia or composable — only on request |
| Auth, session, global UI (toast, sidebar) | Pinia `app/stores/` |

Do not duplicate `useFetch` cache in store without an intentional editable draft. Layers — [`architecture.md`](architecture.md).

### Server state: canon vs opt-in (upstream `pinia-coloda`, `pinia-v3`, adapted)

- **Template canon:** lists/details from API — [`composables.md`](composables.md) (`useFetch`, `useApi` / `useApiFetch`), not a separate cache layer in Pinia.
- **Pinia Colada / TanStack Query** — only if team explicitly chose stack; do not add to the base Nuxt stack by default.
- Vendor **Options API store** (`state` / `getters` / `actions`) — do not migrate; stay on Setup Stores.

### Plugins and store outside components (antfu `pinia`, adapted)

- Custom plugins — rare; `pinia-plugin-persistedstate` — see § Persistence.
- In **route middleware** and guards read store via `useXxxStore()` inside middleware function (Nuxt request context), not from module scope.

## Store structure

```typescript
import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", () => {
	const user = ref<User | null>(null);
	const accessToken = ref<string | null>(null);
	const isLoading = ref(false);

	const isAuthenticated = computed(() => accessToken.value !== null);
	const userName = computed(() => user.value?.name ?? "Гость");

	function setAuth(nextUser: User, token: string) {
		user.value = nextUser;
		accessToken.value = token;
	}

	function logout() {
		user.value = null;
		accessToken.value = null;
	}

	async function login(credentials: LoginDto) {
		isLoading.value = true;
		try {
			const { user: u, token } = await $fetch<LoginResponse>("/api/auth/login", {
				method: "POST",
				body: credentials,
			});
			setAuth(u, token);
		} finally {
			isLoading.value = false;
		}
	}

	return {
		user,
		accessToken,
		isLoading,
		isAuthenticated,
		userName,
		login,
		logout,
		setAuth,
	};
});
```

## Naming

- **File**: `app/stores/useAuthStore.ts` (camelCase, `use` prefix)
- **Store ID**: `"auth"`, `"ui"` — lowercase, no `use` prefix
- **Export**: `useAuthStore`, `useUiStore`

## State and getters

- State — **`ref`** / **`reactive`** inside setup function
- Derived values — **`computed`**, do not duplicate in `ref`
- Parameterized “getters” — `computed` returning a function or plain function reading refs

## Actions

- Plain **`function`** / **`async function`** in same setup; mutate via `.value`
- Do not swallow errors — throw or handle in component
- Heavy HTTP logic with 2+ call sites can move to composable; store stays orchestration and shared state
- If UI depends on async: explicit `isLoading` / `error` (or `status`), **reset `error` before retry**
- Validate action payload at boundary (types / Zod) before mutating state
- Getters — pure `computed`; side effects and I/O only in actions

## Usage in component

```vue
<script setup lang="ts">
const authStore = useAuthStore();

const isLoggedIn = computed(() => authStore.isAuthenticated);

async function handleLogin(form: LoginDto) {
	await authStore.login(form);
	await navigateTo("/dashboard");
}

const { user, isLoading } = storeToRefs(authStore);
const { login, logout } = authStore;
</script>
```

- **`storeToRefs`** — when destructuring state and computed from store
- **Methods** can destructure without `storeToRefs`
- Do not cache `useXxxStore()` at module scope — call in `setup` / composable

## SSR

`@pinia/nuxt` — separate instance per request. Do not hold store in module-level variables.

## Persistence

`pinia-plugin-persistedstate` with setup store — per plugin docs (`persist` in second-arg options if hybrid API, or wrapper). In canon — only on explicit project requirement.

- Persist **allowlist** fields only (preferences, local draft)
- **Do not** persist access/refresh tokens, raw PII, auth decisions
- Data from storage — **untrusted**: validate before critical workflows
- Account for hydration before UI that depends on persisted state

## Testing

- Components with store — `@pinia/testing` or explicit store mock
- Domain actions — unit test store directly
- **Reset Pinia** between tests (no shared leakage)
- With Vite HMR in dev — optional `acceptHMRUpdate(useXxxStore, import.meta.hot)` in store file

## Anti-patterns

- ❌ **Options API store** (`defineStore("id", { state, getters, actions })`) — legacy for template
- ❌ Destructuring refs from store without `storeToRefs`
- ❌ Direct mutation from template of foreign store (`authStore.user = …`) — via actions
- ❌ `reactive` on entire store from outside — only inside `defineStore`
- ❌ In state: DOM nodes, timers, `Request`/`Response`, singletons outside Pinia lifecycle
- ❌ Circular store A ↔ B reads in setup — compose via actions / `computed`
- ❌ Mutating props or route objects via store actions