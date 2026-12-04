# Create Page — маршрут и SEO

## Зачем

Новая страница в `app/pages/`: URL по имени файла, `definePageMeta` (layout, middleware), `useSeoMeta`, тонкая разметка — данные из composables.

## Когда агент опирается на модуль

- Новый раздел сайта, list/detail, защищённый маршрут (`middleware: 'auth'`).
- SEO, Open Graph, выбор SSR/SSG/prerender для маршрута.
- Шаг многошагового flow с отдельным URL.

## Канон

[SKILL.md](./SKILL.md) · [`references/pages.md`](../nuxt-rules/references/pages.md) · [`seo.md`](../nuxt-rules/references/seo.md) · [`rendering-strategies.md`](../nuxt-rules/references/rendering-strategies.md).

## Связанные модули

- [`nuxt-project`](../../../rules/frontend/nuxt-project/README.md) — файловый роутинг.
- [`auth-bff`](../auth-bff/SKILL.md) — закрытые страницы и login.
- [`create-composable`](../create-composable/SKILL.md) — fetch вне SFC.
- [`vue-component`](../../../rules/frontend/vue-component/README.md) — разметка страницы.

## Справочник

Примеры: [examples.md](./examples.md)
