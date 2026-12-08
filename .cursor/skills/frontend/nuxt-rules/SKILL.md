---
name: nuxt-rules
description: Conventions and rules for Nuxt 3/4 projects using Vue 3 Composition API with <script setup>, TypeScript strict mode, SCSS with CSS Custom Properties and BEM, Pinia stores, auto-imports, and component structure with UI/Layout/State prefixes. Use when editing .vue files, creating Vue components, pages or composables, working with Pinia stores, writing SCSS styles, or when the working directory contains nuxt.config.ts. Also use for questions about Nuxt conventions, SSR safety, and Vue SFC structure.
---

# Nuxt Rules

Core rules for Nuxt 3/4 projects. Details — in `references/`, read as needed.

## Stack

Nuxt 3/4, Vue 3 (Composition API, `<script setup lang="ts">`), TypeScript strict, SCSS + CSS Custom Properties, Pinia, pnpm.

## Project structure

`app/` and `server/` tree, composable-first, UI/Layout/State, when Pinia vs `useSitePublic()` — **`references/architecture.md`**. Always-on brief: `rules/nuxt-project/nuxt-project.mdc`.

## Auto-imports — critical

**Do NOT import manually**: `ref`, `computed`, `watch`, `onMounted`, `onUnmounted`, `useState`, `useRuntimeConfig`, `navigateTo`, `definePageMeta`, `useSeoMeta`, `useHead`, `useFetch`, `useAsyncData`, `useRoute`, `useRouter`.

Components register with `pathPrefix: false` — use by name without import.

## Component structure

- **UI**: prefix `My` (`MyBtn`, `MyInput`, `MySelect`) — each in `app/components/UI/MyName/MyName.vue`
- **Layout**: prefix `App` (`AppHeader`, `AppFooter`, `AppBreadcrumbs`)
- **State**: prefix `App` (`AppLoading`, `AppError`, `AppEmpty`, `AppModal`, `AppToast`)
- **Line limits**: ≤150 ok, 150–250 acceptable, >250 — split

More: `references/components.md`

## Vue SFC — block order

```vue
<script setup lang="ts">
// 1. Imports (only non-auto-imported)
// 2. defineProps / defineEmits (via defineProps<T>())
// 3. Reactive data (ref, computed)
// 4. Methods
// 5. Lifecycle hooks
</script>

<template>
	<!-- Single root with BEM class -->
</template>

<style scoped lang="scss">
// Import config and mixins via @use
</style>
```

## Styles

- **Design tokens** — CSS Custom Properties in `_tokens.scss`: `color: var(--ds-c-primary);`
- **Do NOT hardcode** colors, spacing, shadows, radii — always from tokens
- **Dark theme** — `[data-theme="dark"]` in `_dark.scss`
- **Breakpoints** — SCSS variables in `var.scss` (CSS vars do not work in `@media`)
- **BEM**: `.block`, `.block__element`, `.block--modifier`
- **`<style scoped>`** always

More: `references/styles.md`

## Pinia — Composition API (Setup Stores)

```typescript
export const useAuthStore = defineStore("auth", () => {
	const user = ref<User | null>(null);
	const isLoggedIn = computed(() => user.value !== null);
	async function login(credentials: LoginDto) {
		/* ... */
	}
	return { user, isLoggedIn, login };
});
```

More: `references/pinia.md` (state ownership: server vs Pinia, persistence, testing).

## RuntimeConfig

- **Public** (client): `useRuntimeConfig().public.apiUrl`
- **Private** (server only): `useRuntimeConfig().fastApiUrl`

Keys in `nuxt.config.ts` (`runtimeConfig` / `runtimeConfig.public`), values from `.env` (incl. **`NUXT_PUBLIC_`** for client).

### `.env.example` (repository)

**`.env.example`** in Git — **field names and meaning reference**, not working config: **no** secrets, production keys, private URLs; local ports/`localhost` in example **optional** — comment + empty value enough. Real values in **`.env`**.

## SEO

On every page:

```typescript
useSeoMeta({
	title: "Title",
	description: "Description",
	ogTitle: "Title — Site",
});
```

## SSR safety in composables

Before `window`/`document`/`localStorage`:

```typescript
if (import.meta.client) {
  window.addEventListener(...)
}
```

More: `references/composables.md`

## Key prohibitions

- ❌ Manual import of Nuxt auto-imports
- ❌ Hardcoded colors/spacing/radii in SCSS
- ❌ `window`/`document` without `import.meta.client`
- ❌ **Secrets and production URLs in `.env.example`** (file is committed)
- ❌ Vue Options API (only Composition API with `<script setup>`)
- ❌ Pinia Options API (`defineStore("id", { state, getters, actions })`) — Setup Stores only
- ❌ Scoped styles without `lang="scss"`

## See also

- `references/architecture.md` — folders, BFF `server/`, page vs composable vs store
- `references/nuxt-config.md` — `nuxt.config` vs `app.config`, env, `runtimeConfig`
- `references/pages.md`, `references/seo.md`, `references/rendering-strategies.md` — routes, meta, SSR/routeRules
- `references/e2e-and-api.md` — Playwright tier; seams → util `testing-seams.md`
- `references/nitro-errors.md` — `createError`, log vs public (BFF details → `bff-nitro.mdc`)
- `references/components.md` — structure, prefixes, variants, limits
- `references/styles.md` — tokens, BEM, mixins, variant configs
- `references/composables.md` — `use*` pattern, SSR safety, reactivity
- `references/multi-step-state.md` — `useState`, multi-step flows, step from URL
- `references/pinia.md` — Setup Stores, `storeToRefs`, SSR
