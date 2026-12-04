# Nuxt Project — базовые конвенции

## Зачем

Краткий always-on вход: авто-импорты, файловый роутинг, UI/Layout/State, page vs composable vs Pinia, `runtimeConfig` / `useSitePublic()`, без Options API для новых SFC.

## Когда агент опирается на модуль

- Любая существенная задача в Nuxt-проекте — rule **alwaysApply: true**.
- Новый маршрут, composable, store, правка `nuxt.config.ts`.
- Вопрос «куда положить код» в дереве `app/`.

## Канон

[nuxt-project.mdc](./nuxt-project.mdc) · дерево: [`nuxt-rules/references/architecture.md`](../../../skills/frontend/nuxt-rules/references/architecture.md) · конфиг: [`nuxt-config.md`](../../../skills/frontend/nuxt-rules/references/nuxt-config.md).

## Связанные модули

- [`nuxt-rules`](../../../skills/frontend/nuxt-rules/SKILL.md) — развёрнутое ядро.
- [`clean-code`](../nuxt-clean-code/README.md), [`vue-component`](../vue-component/README.md).
- Util: [`clean-code-core`](../clean-code-core/clean-code-core.mdc), [`runtime-env`](../bff-core/references/runtime-env.md).

## Справочник

Примеры: [examples.md](./examples.md)
