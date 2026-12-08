# Префикс `ds` для design tokens

## Цель

Изолировать CSS Custom Properties из `_tokens.scss` от переменных сторонних модулей (`@nuxt/ui` и др.) без привязки к имени проекта; сохранить возможность вынести токены в shared-пакет.

## Сделано

- Все токены в `:root` и переопределения в `_dark.scss` получили префикс `--ds-` (design system).
- Обновлены использования в `app/` (стили, компоненты, layouts, pages).
- Синхронизированы `docs/design-tokens-sedona.md`, README стилей, skill/rule design-system.

## Примеры

- `var(--c-text)` → `var(--ds-c-text)`
- `var(--spacing-md)` → `var(--ds-spacing-md)`

SCSS-брейкпоинты в `var.scss` (`$breakpoint-*`) не менялись — они не в `:root`.

## Как проверить

1. `pnpm run dev` — вёрстка и цвета как раньше.
2. В DevTools на `:root` — свойства с префиксом `--ds-`.
3. Скан `app/` на «старые» `var(--…)` без `ds` (должно быть 0, кроме комментариев `var(--token)`):

```bash
node scripts/check-design-tokens.mjs
```

## Аудит (2026-12-08)

- **Vue:** `MainHero`, `AppHeader`, `AppFooter`, `AppHeaderTitle` (пустой), `index`, `catalog` — без старых токенов или без стилей.
- **Стили:** `assets/styles/*`, `layouts/default` — только `--ds-*`.
- **UI kit** (`app/components/UI/`) — в репозитории пока нет файлов.
