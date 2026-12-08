# Pages: routing, meta, list/detail

Reference: canonical Nuxt layout (`app/pages/`). Page — thin layer: route, `definePageMeta`, SEO, Layout + domain components. Move logic to composable (`use*List`, `use*Detail`) or Pinia for global state.

## File-based routing

| File                        | URL               |
| --------------------------- | ----------------- |
| `pages/index.vue`           | `/`               |
| `pages/about.vue`           | `/about`          |
| `pages/login.vue`           | `/login`          |
| `pages/items/index.vue`     | `/items`          |
| `pages/items/[id].vue`      | `/items/:id`      |
| `pages/users/[id]/edit.vue` | `/users/:id/edit` |

Dynamic segments:

- `[id].vue` — required segment
- `[[slug]].vue` — optional segment
- `[...slug].vue` — catch-all

Naming: list — `index.vue` in resource folder; detail — `[param].vue`, param name matches `route.params`.

## `definePageMeta`

### Middleware (auth)

In template — `app/middleware/auth.ts`: unsigned users redirected (currently to `/`; product often `/login`).

```vue
<script setup lang="ts">
definePageMeta({
	middleware: "auth",
});
</script>
```

Global guard — rename middleware to `auth.global.ts` (see file comments). **Not** Sanctum / Laravel guard — only Pinia `useAuthStore` + BFF cookie.

### Layout

```vue
<script setup lang="ts">
definePageMeta({
	layout: "default", // or "admin" if layout exists
});

// No layout (bare page, rare):
// definePageMeta({ layout: false });
</script>
```

Login reference: `layout: "default"`, form on page, redirect if already `authStore.isAuthenticated`.

### Redirect

Prefer `routeRules` in `nuxt.config.ts` (no Vue render) — see [rendering-strategies.md](./rendering-strategies.md). In meta:

```vue
<script setup lang="ts">
definePageMeta({
	redirect: "/items",
});
</script>
```

## Thin page principle

| On page                        | In composable / component                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `definePageMeta`, `useSeoMeta` | fetch, filters, pagination                                                                             |
| `useRoute` → param for id      | `useApi` / `useApiFetch`, error handling                                                               |
| Markup skeleton, slots         | table/cards in `components/{Domain}/`                                                                  |
| Submit button `loading`        | `submit()` in composable without internal `loading` — see [multi-step-state.md](./multi-step-state.md) |

Do not bloat `<script setup>`: if logic exceeds ~30–40 lines — `useItemList.ts` / `useItemDetail.ts`.

## List page

```vue
<!-- app/pages/items/index.vue -->
<script setup lang="ts">
definePageMeta({ middleware: "auth" });

useSeoMeta({
	title: "Список",
	description: "Управление элементами",
});

const { items, pending, error, refresh, page, setPage, totalPages } =
	useItemList();

const site = useSitePublic(); // optional: subtitle with contact from config
</script>

<template>
	<div class="items-page">
		<h1 class="items-page__title title title--h1">Элементы</h1>
		<p v-if="site.supportEmail" class="items-page__hint text--body">
			Вопросы: {{ site.supportEmail }}
		</p>

		<AppLoading v-if="pending" variant="skeleton" />
		<AppError
			v-else-if="error"
			title="Не удалось загрузить список"
			retryable
			@retry="refresh"
		/>
		<AppEmpty
			v-else-if="!items.length"
			title="Список пуст"
			message="Добавьте первый элемент"
		/>
		<template v-else>
			<ItemTable :items="items" @refresh="refresh" />
			<MyPagination
				v-if="totalPages > 1"
				variant="base"
				@click="setPage(page + 1)"
			>
				{{ page }} / {{ totalPages }}
			</MyPagination>
		</template>
	</div>
</template>
```

Filters synced with URL — query in `route.query`, update via `router.replace`, logic in composable.

## Detail page

```vue
<!-- app/pages/items/[id].vue -->
<script setup lang="ts">
definePageMeta({ middleware: "auth" });

const route = useRoute();
const id = computed(() => String(route.params.id));

const { item, pending, error, refresh } = useItemDetail(id);

useSeoMeta({
	title: () => (item.value ? item.value.title : "Элемент"),
	description: () => item.value?.summary ?? "Карточка элемента",
});
</script>

<template>
	<div class="item-detail">
		<AppLoading v-if="pending" variant="spinner" />
		<AppError
			v-else-if="error"
			title="Не удалось загрузить"
			retryable
			@retry="refresh"
		/>
		<ItemDetailCard v-else-if="item" :item="item" @updated="refresh" />
	</div>
</template>
```

For **public** details without auth remove `middleware`; dynamic SEO title — `useSeoMeta` with getters **after** `useAsyncData`/`useFetch`, not in `onMounted` (see [seo.md](./seo.md)).

## Public storefront pages

Contacts, address, company name — from **`useSitePublic()`** (`runtimeConfig.public.site`), not hardcoded in template or Pinia:

```vue
<script setup lang="ts">
const { phones, addresses } = useSitePublic();
</script>
```

Type `SitePublic`, defaults and env — see [architecture.md](./architecture.md).

## Multi-step flows

One step = one route; data between steps — `useState` in composable. **Not** one route with `currentStep` ref.

Details: **[multi-step-state.md](./multi-step-state.md)**.

## Navigation

After new page — link in `AppHeader` / footer (`MyNavLink`) if section is in menu. In-app links — `MyNavLink` or `NuxtLink`, not raw `<a href>`.

## Naming checklist

| Type        | File                       |
| ----------- | -------------------------- |
| List        | `{resource}/index.vue`     |
| Detail      | `{resource}/[id].vue`      |
| Nested edit | `{resource}/[id]/edit.vue` |

- [ ] File in `app/pages/`
- [ ] `definePageMeta` (layout / middleware) if needed
- [ ] `useSeoMeta` (or intentional inherit from `app.vue`)
- [ ] BEM on root, `scoped` SCSS, tokens `--ds-spacing-*`, `--ds-c-*`
- [ ] Heavy logic in composable, UI in domain components

## Related

- **[create-page/SKILL.md](../../create-page/SKILL.md)** — page creation skill
- **[seo.md](./seo.md)** — meta, `titleTemplate`, SSR/prerender
- **[rendering-strategies.md](./rendering-strategies.md)** — `routeRules`
- **[composables.md](./composables.md)** — fetch, SSR
- **[architecture.md](./architecture.md)** — composable-first, Pinia vs site config

## Not from agentic (not in template)

`permissions` in `definePageMeta`, `useAppHeader` / `useBreadcrumbs`, `features/*` queries, XTable/UTabs, Sanctum, realtime channels — do not copy.
