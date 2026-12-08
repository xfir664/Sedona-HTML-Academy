# Архитектура репозитория (`output/client`)

Карта корня проекта. Детали `app/` — [colocation-naming.md](../app/colocation-naming.md), [components-structure.md](../app/components-structure.md), [scripts-structure.md](../app/scripts-structure.md), [composables-and-stores-structure.md](../app/composables-and-stores-structure.md).

## Дерево (корень)

```text
client/
├── app/                 # Nuxt UI, composables, scripts, stores (см. docs/*-structure)
├── server/              # Nitro — BFF, server/scripts (README)
├── public/                # Статика по URL /
├── assets/                # Устаревший корень? → prefer app/assets (если есть)
├── configs/               # Разнесённые фрагменты nuxt.config и др.
├── projectScripts/        # Скрипты, вызываемые из package.json (pnpm)
├── _localScripts/         # Личные/разовые скрипты (не в git, кроме README)
├── _mockData/             # Фикстуры для dev и тестов
├── tests/                 # Vitest / Playwright (когда подключены)
├── patches/               # pnpm patchedDependencies
├── .cursor/               # Rules/skills Cursor (деплой); см. .cursor/README.md
├── .vscode/               # Схемы и настройки редактора
├── graphify-out/          # Локальный граф Graphify (не коммитить индекс)
├── logs/                  # Локальные файловые логи (опционально, gitignore)
├── docs/                  # planning/, feedback/, repo/, app/ — docs/README.md
├── nuxt.config.ts         # Точка входа; тяжёлое — в configs/
└── package.json
```

## Назначение папок

| Папка                                               | README | Назначение                                                                                                                                      |
| --------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| [`_localScripts/`](../../_localScripts/README.md)   | да     | Одноразовые скрипты и черновики агента; **не** в `package.json` — см. [feedback](../feedback/entries/2026-12-08-local-scripts-folder-policy.md) |
| [`_mockData/`](../../_mockData/README.md)           | да     | JSON/TS фикстуры для UI и тестов                                                                                                                |
| [`configs/`](../../configs/README.md)               | да     | Части конфигов (Nuxt modules, routeRules, …)                                                                                                    |
| [`projectScripts/`](../../projectScripts/README.md) | да     | Официальные node-скрипты проекта для `pnpm run`                                                                                                 |
| [`logs/`](../../logs/README.md)                     | да     | Файловые логи локально; см. рекомендацию server vs root                                                                                         |
| [`server/`](../../server/README.md)                 | да     | Nitro; `server/scripts/` как `app/scripts/`                                                                                                     |
| [`public/`](../../public/README.md)                 | да     | Файлы как есть на `/`                                                                                                                           |
| [`tests/`](../../tests/README.md)                   | да     | Автотесты                                                                                                                                       |
| [`patches/`](../../patches/README.md)               | да     | pnpm patch                                                                                                                                      |
| [`.vscode/`](../../.vscode/README.md)               | да     | package.json schema и workspace settings                                                                                                        |
| [`graphify-out/`](../../graphify-out/README.md)     | да     | Артефакты `graphify extract`                                                                                                                    |
| [`.cursor/`](../../.cursor/README.md)               | да     | Локальный деплой rules/skills; обсуждение → `docs/feedback/`                                                                                    |

## Скрипты: три уровня

| Уровень            | Где                                        | В git              | Пример                      |
| ------------------ | ------------------------------------------ | ------------------ | --------------------------- |
| **pnpm**           | `projectScripts/` + `package.json` scripts | да                 | `lint:check`, codegen       |
| **Локально**       | `_localScripts/`                           | нет (кроме README) | «быстро дернуть API»        |
| **Код приложения** | `app/scripts/`, `server/scripts/`          | да                 | pure functions, маппинг BFF |

## Логи

По умолчанию — **консоль** (Nuxt/Nitro dev). Папка [`logs/`](../../logs/README.md) — только если нужны **файлы** на диске; для чисто server-side dump рассмотрите `server/logs/` (см. README logs).

## Тема (светлая / тёмная)

Стратегия **не зафиксирована**: CSS-токены в `app/assets/styles/_dark.scss` или `@nuxtjs/color-mode` (+ Nuxt UI). См. [theme-strategy.md](./theme-strategy.md), [color-mode.md](./color-mode.md). Стили: [../app/styles.md](../app/styles.md).

## Связь с каноном rules

Структура `app/` и опциональный `server/` согласованы с [`rules/clean-code/references/nuxt-paths.md`](../../../../rules/clean-code/references/nuxt-paths.md). Nest в репо **не обязателен** — [stack-independence](../../../../rules/clean-code/references/stack-independence.md).

## План

Backlog: [PLAN.md](../planning/PLAN.md). Индекс доков: [README.md](../README.md).
