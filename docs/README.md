# Документация `output/client`

Точка входа для разработчика и агента. Корневой обзор: [**../README.md**](../README.md).

## Разделы

| Папка | О чём |
|-------|--------|
| [**planning/**](./planning/README.md) | Backlog |
| [**feedback/**](./feedback/README.md) | Заметки пользователя, обсуждение client / `.cursor` |
| [**repo/**](./repo/README.md) | Корень репо, server, модули, rules, тема |
| [**app/**](./app/README.md) | `app/`: структура, assets, styles |

## Быстрые ссылки

### Планирование и обратная связь

| Документ | Назначение |
|----------|------------|
| [planning/PLAN.md](./planning/PLAN.md) | Backlog |
| [feedback/README.md](./feedback/README.md) | Темы для обсуждения (client, `.cursor`, канон) |
| [feedback/TEMPLATE.md](./feedback/TEMPLATE.md) | Шаблон заметки в `feedback/entries/` |

### Репозиторий и Nitro

| Документ | Назначение |
|----------|------------|
| [repo/architecture.md](./repo/architecture.md) | Дерево корня |
| [repo/server.md](./repo/server.md) | `server/`, BFF, ошибки |
| [repo/modules/README.md](./repo/modules/README.md) | Nuxt-модули |
| [repo/canon-rules.md](./repo/canon-rules.md) | Канон `rules/frontend` + Nitro |
| [repo/theme-strategy.md](./repo/theme-strategy.md) | Токены vs color-mode |
| [repo/color-mode.md](./repo/color-mode.md) | Как пользоваться color-mode |

### Приложение

| Документ | Назначение |
|----------|------------|
| [app/colocation-naming.md](./app/colocation-naming.md) | Имена модулей |
| [app/components-structure.md](./app/components-structure.md) | Компоненты |
| [app/scripts-structure.md](./app/scripts-structure.md) | Pure functions |
| [app/composables-and-stores-structure.md](./app/composables-and-stores-structure.md) | Composables / stores |
| [app/assets.md](./app/assets.md) | `assets/`: svg, sprite, imgs |
| [app/styles.md](./app/styles.md) | SCSS, токены, stylelint |

## Канон вне client

`rules/clean-code/references/nuxt-paths.md`, `skills/frontend/nuxt-rules/` в `.new-ai-rules`.