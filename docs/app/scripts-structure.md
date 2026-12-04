# Структура pure-функций (`_funcs/` и `app/scripts`)

Сводка имён (функции kebab-case, composables `useИмя`): [colocation-naming.md](./colocation-naming.md).

Одна и та же **схема колокации** для чистых функций:

| Область | Путь | Потребители |
|---------|------|-------------|
| Блок компонента | `components/.../Block/_funcs/<kebab-name>/` | **1** блок (или один composable блока) |
| Shared | `app/scripts/<kebab-name>/` | **2+** файла |

Эталоны:

- Блок: [`app/components/example/_funcs/func-name/`](../app/components/example/_funcs/func-name/README.md)
- Shared: [`app/scripts/func-name/`](../app/scripts/func-name/README.md)

## Именование

| Что | Стиль | Пример |
|-----|--------|--------|
| Папка функции | **kebab-case** | `format-catalog-price/` |
| Главный файл | **kebab-case**.ts | `format-catalog-price.ts` |
| Имя `export function` | **camelCase** | `export function formatCatalogPrice()` |

## Папка одной функции

```text
app/scripts/format-catalog-price/
├── format-catalog-price.ts    # публичный API
├── _constants/                # по необходимости
├── _types/
├── _interface/
├── _funcs/                    # приватное разбиение
└── …
```

Импорт:

```typescript
import { formatCatalogPrice } from "~/scripts/format-catalog-price/format-catalog-price";
```

Внутри блока (из `.vue` или `_composables`):

```typescript
import { parseExampleFilter } from "./_funcs/parse-example-filter/parse-example-filter";
```

Подпапки `_…` — как в [components-structure.md](./components-structure.md#приватные-папки-_-внутри-блока); в `scripts/` не используем `_composables/` и `_stores/` по умолчанию.

## Вложенность внутри `_funcs/`

Приватный кусок разросся → папка **kebab-case** с **той же** структурой, что у родителя:

```text
app/scripts/format-catalog-price/
├── format-catalog-price.ts
└── _funcs/
    └── normalize-price-part/
        ├── normalize-price-part.ts
        ├── _types/
        └── _funcs/
```

Всё под `_funcs/` не re-export из корневого `format-catalog-price.ts`, если это не публичный контракт.

То же в блоке:

```text
components/catalog/CatalogFilter/_funcs/
└── parse-query-to-filters/
    ├── parse-query-to-filters.ts
    └── _funcs/
        └── split-filter-token/
            └── split-filter-token.ts
```

## Когда класть куда

| Ситуация | Где |
|----------|-----|
| Только этот блок | `Block/_funcs/<kebab-name>/` |
| 2+ файла | `app/scripts/<kebab-name>/` (перенос из `_funcs`) |
| Реактивность | `app/composables/useName/` — [composables-and-stores-structure.md](./composables-and-stores-structure.md) |

## `app/utils/`

Не используем плоский `utils/`; канон — папка на функцию в `scripts/` или `_funcs/`.

## Nuxt

Auto-import **не** покрывает `app/scripts/` и `components/**/_funcs/**` — импорт явный.

Опционально: `imports.dirs` в `nuxt.config` (см. PLAN).

Тесты: `*.spec.ts` рядом с `<kebab-name>.ts` или в `tests/`.

## Схема потока

```mermaid
flowchart LR
  A["Block/_funcs/kebab-name/"] --> B{2+ потребителя?}
  B -->|нет| A
  B -->|да| C["app/scripts/kebab-name/"]
```

## Открытые вопросы

1. Barrel `app/scripts/index.ts` — нужен или только прямые пути?
2. ESLint boundary на импорт из чужого `_funcs/`?

## Ссылки

- [PLAN.md](./PLAN.md) §2
- [components-structure.md](./components-structure.md)
- [composables-and-stores-structure.md](./composables-and-stores-structure.md)