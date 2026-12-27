# Приложение (`app/`)

Соглашения по Nuxt UI-слою. Эталон в коде: `app/components/Layout/AppHeader/`, `app/components/Main/MainAdvantages/`. Для агента: правило `.cursor/rules/frontend/app-colocation/`.

## Структура кода

| Файл                                                                         | Описание                  |
| ---------------------------------------------------------------------------- | ------------------------- |
| [colocation-naming.md](./colocation-naming.md)                               | kebab / `useName`         |
| [components-structure.md](./components-structure.md)                         | Роуты, блоки, `global/`   |
| [scripts-structure.md](./scripts-structure.md)                               | `app/scripts/`, `_funcs/` |
| [composables-and-stores-structure.md](./composables-and-stores-structure.md) | Composables, Pinia        |

## Assets и стили

| Файл                                                                   | Описание                             |
| ---------------------------------------------------------------------- | ------------------------------------ |
| [assets.md](./assets.md)                                               | `svg/`, sprite, `imgs/`              |
| [styles.md](./styles.md)                                               | SCSS, токены, компонентные `_config` |
| [../../app/assets/styles/README.md](../../app/assets/styles/README.md) | Карта файлов `styles/`               |

## Связанное

- [../repo/server.md](../repo/server.md) — BFF
- [../repo/modules/README.md](../repo/modules/README.md) — image, icon, UI
- [../repo/color-mode.md](../repo/color-mode.md) — тема
