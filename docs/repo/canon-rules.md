# Канон правил (frontend + Nitro)

Проект живёт в монорепо **`.new-ai-rules`**. Для `output/client` актуальны rules из **`rules/frontend/`** (при деплое в app — копия в `.cursor/rules/`).

Пути ниже — от корня `.new-ai-rules` (`../../../../rules/…` от этого файла).

## Всегда полезно

| Rule | Зачем |
|------|--------|
| [nuxt-project.mdc](../../../../rules/frontend/nuxt-project/nuxt-project.mdc) | App Router, auto-imports, Pinia, runtimeConfig |
| [nuxt-clean-code](../../../../rules/frontend/nuxt-clean-code/nuxt-clean-code.mdc) | Куда класть utils, composables, colocation |
| [vue-component.mdc](../../../../rules/frontend/vue-component/vue-component.mdc) | SFC, `<script setup>`, стили |
| [scss-styling.mdc](../../../../rules/frontend/scss-styling/scss-styling.mdc) | Токены, mixins, `_config.scss` |
| [package-managers.mdc](../../../../rules/frontend/package-managers/package-managers.mdc) | pnpm по lockfile |
| [lint-after-edits.mdc](../../../../rules/frontend/lint-after-edits/lint-after-edits.mdc) | `pnpm lint:check` после правок TS/Vue |

## BFF и Nitro (`server/`)

| Rule | Зачем |
|------|--------|
| [bff-core.mdc](../../../../rules/frontend/bff-core/bff-core.mdc) | Same-origin `/api`, мапперы, тесты |
| [bff-nitro.mdc](../../../../rules/frontend/bff-nitro/bff-nitro.mdc) | `server/api`, `createError`, routeRules |
| [public-api-errors.mdc](../../../../rules/frontend/public-api-errors/public-api-errors.mdc) | Короткие ошибки в UI, лог на сервере |
| [api-error-contract.md](../../../../rules/frontend/public-api-errors/references/api-error-contract.md) | Форма JSON ошибок, 422 |

Skill: `skills/frontend/bff-proxy/SKILL.md`, `skills/frontend/nuxt-rules/`.

## Тестирование

| Rule | Зачем |
|------|--------|
| [testing-core.mdc](../../../../rules/frontend/testing-core/testing-core.mdc) | Пирамида unit / integration / e2e |
| [nuxt-testing.mdc](../../../../rules/frontend/nuxt-testing/nuxt-testing.mdc) | Vitest, Playwright, seams |

## Качество и контент

| Rule | Зачем |
|------|--------|
| [html-semantics.mdc](../../../../rules/frontend/html-semantics/html-semantics.mdc) | Landmarks, заголовки |
| [nuxt-code-review.mdc](../../../../rules/frontend/nuxt-code-review/nuxt-code-review.mdc) | Чеклист ревью Vue/Nuxt |
| [code-review-shared.mdc](../../../../rules/frontend/code-review-shared/code-review-shared.mdc) | Формат ревью |
| [site-public-metadata.mdc](../../../../rules/frontend/site-public-metadata/site-public-metadata.mdc) | Контакты в config, не в store |

## Структура репо (client)

| Документ | Содержание |
|----------|------------|
| [nuxt-paths.md](../../../../rules/clean-code/references/nuxt-paths.md) | Дерево storefront |
| [stack-independence.md](../../../../rules/clean-code/references/stack-independence.md) | Nuxt без обязательного Nest |

## Отчёты

После крупных задач в **каноне** — [daily-reports.mdc](../../../../rules/frontend/daily-reports/daily-reports.mdc) → `docs/reports/YYYY-MM-DD/…` в `.new-ai-rules`.

## Обратная связь (client / `.cursor`)

Заметки и темы для обсуждения, не backlog: [../feedback/README.md](../feedback/README.md). Локальный деплой rules: [`.cursor/README.md`](../../.cursor/README.md).

## Локальная документация client

| Тема | Файл |
|------|------|
| `app/` | [../app/README.md](../app/README.md) |
| `server/` | [server.md](./server.md) |
| Assets / styles | [../app/assets.md](../app/assets.md), [../app/styles.md](../app/styles.md) |
| Модули | [modules/README.md](./modules/README.md) |
| Тема | [theme-strategy.md](./theme-strategy.md), [color-mode.md](./color-mode.md) |