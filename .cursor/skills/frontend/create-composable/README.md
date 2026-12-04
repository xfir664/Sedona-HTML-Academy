# Create Composable — реактивная логика

## Зачем

Новый `app/composables/useX.ts`: именованный экспорт, SSR-safe доступ к browser API, shared state через `useState`, HTTP через `useApi` / `useApiFetch`.

## Когда агент опирается на модуль

- Логика используется на **2+** страницах или вынесена из перегруженного SFC.
- Обёртка над API с `ref`/`computed`, фильтры списка, многошаговый flow.
- Нужен composable вместо дублирования в `<script setup>`.

## Канон

[SKILL.md](./SKILL.md) · многошаговые потоки: [`nuxt-rules/references/multi-step-state.md`](../nuxt-rules/references/multi-step-state.md) · паттерны: [`references/composables.md`](../nuxt-rules/references/composables.md).

## Связанные модули

- [`clean-code`](../../../rules/frontend/nuxt-clean-code/README.md) — порог 2+ файла для `app/composables/`.
- [`nuxt-project`](../../../rules/frontend/nuxt-project/README.md) — page vs composable vs store.
- [`testing`](../../../rules/frontend/nuxt-testing/README.md) — unit composable в Vitest.
- [`create-page`](../create-page/SKILL.md) — страница остаётся тонкой.

## Справочник

Примеры: [examples.md](./examples.md)
