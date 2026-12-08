---
name: create-page
description: Create a Nuxt page — route, definePageMeta (middleware, layout), SEO, thin list/detail composition. Use for new URL, section, protected route, or multi-step flow step.
---

# Creating a page

Full patterns: **[nuxt-rules/references/pages.md](../nuxt-rules/references/pages.md)** · SEO: **[seo.md](../nuxt-rules/references/seo.md)** · rendering: **[rendering-strategies.md](../nuxt-rules/references/rendering-strategies.md)** · URL steps + `useState`: **[multi-step-state.md](../nuxt-rules/references/multi-step-state.md)**.

## File structure

Page in `app/pages/`. File name = URL.

| File              | URL          |
| ----------------- | ------------ |
| `index.vue`       | `/`          |
| `about.vue`       | `/about`     |
| `items/index.vue` | `/items`     |
| `items/[id].vue`  | `/items/:id` |

Page stays **thin**: meta + SEO + markup; fetch/filters — composable (`useItemList`, `useItemDetail`).

## Template (public)

```vue
<script setup lang="ts">
useSeoMeta({
	title: "Page title",
	description: "Description for search engines",
	ogTitle: "Page title",
	ogDescription: "Description for search engines",
});

const site = useSitePublic(); // contacts/name — storefront, not hardcoded
</script>

<template>
	<div class="page-name">
		<h1 class="page-name__title title title--h1">Heading</h1>
		<!-- Content; site.* in footer/contacts as needed -->
	</div>
</template>

<style scoped lang="scss">
@use "@/assets/styles/var.scss" as *;
@use "@/assets/styles/mixins" as *;

.page-name {
	padding: var(--ds-spacing-lg) 0;

	&__title {
		margin-bottom: var(--ds-spacing-lg);
	}
}
</style>
```

`app.vue` already sets `titleTemplate` — short `title` in `useSeoMeta` is enough.

## Protected page

```vue
<script setup lang="ts">
definePageMeta({
	middleware: "auth",
});
</script>
```

Auth — Pinia + `app/middleware/auth.ts`, not Sanctum.

## Layout

```vue
<script setup lang="ts">
definePageMeta({
	layout: "default", // or "admin"
});
</script>
```

`layout: false` — no layout wrapper (rare).

## List / detail

- List: `{resource}/index.vue` + list composable + `AppLoading` / `AppError` / `AppEmpty`.
- Detail: `{resource}/[id].vue`, `const id = computed(() => String(route.params.id))`, SEO with getters after data.

Examples — in **pages.md**.

## Multi-step flow

New step = **new file** in `pages/…`, state — composable with `useState`. Not one route with `currentStep`. See **multi-step-state.md**.

## Navigation

Public section — link in `AppHeader` / footer (`MyNavLink`).

```typescript
const navItems: MenuItem[] = [{ label: "New page", to: "/new-page" }];
```

## Checklist

- [ ] File in `app/pages/` (list: `index.vue`, detail: `[id].vue`)
- [ ] `definePageMeta` (middleware / layout) when needed
- [ ] `useSeoMeta()` — title, description; dynamic via getters after fetch
- [ ] Storefront contacts — `useSitePublic()`, not Pinia
- [ ] Logic in composable, UI in domain components
- [ ] BEM on root, `<style scoped lang="scss">`, tokens `--ds-spacing-*` / `--ds-c-*`
- [ ] Typography: `.title--h1`, `.text--body` from `_typography.scss`
- [ ] Nav link if section is in menu
- [ ] Landing vs app area — right mode in `routeRules` (**rendering-strategies.md**)
