# Composables и Pinia stores (колокация)

Краткая сводка имён: [colocation-naming.md](./colocation-naming.md) — **composables = `useИмя/`** (и в `app/composables/`, и в `Block/_composables/`, включая `example/_composables/`).

Та же идея, что у [pure-функций](./scripts-structure.md): **модуль = папка**, внутри главный файл и `_constants`, `_types`, `_funcs`, вложенные `_composables` / `_stores` по необходимости. Порог **2+** потребителя — вынос в `app/composables/` или `app/stores/`.

## Composables

| Область | Путь | Потребители |
|---------|------|-------------|
| Блок | `components/.../Block/_composables/<useName>/` | 1 блок |
| Shared | `app/composables/<useName>/` | 2+ |

### Именование (composables)

| Что | Стиль | Пример |
|-----|--------|--------|
| Папка | **`use` + camelCase** | `useCatalogFilter/` |
| Главный файл | **`useName.ts`** | `useCatalogFilter.ts` |
| Экспорт | **`useName()`** | `export function useCatalogFilter()` |

Не kebab-case для composables.

### Структура модуля

```text
app/composables/useCatalogFilter/
├── useCatalogFilter.ts
├── _constants/
├── _types/
├── _funcs/              # pure helpers (kebab-case подпапки — см. scripts-structure)
├── _composables/        # приватные composables только для этого use*
└── _stores/             # редко: store только для этого composable
```

Эталоны:

- Shared: [`app/composables/useExample/`](../app/composables/useExample/README.md)
- Блок: [`app/components/example/_composables/useExample/`](../app/components/example/_composables/useExample/README.md)

Вложенный приватный composable:

```text
useCatalogFilter/_composables/useCatalogFilterQuery/
└── useCatalogFilterQuery.ts
```

## Stores (Pinia)

| Область | Путь | Потребители |
|---------|------|-------------|
| Блок | `components/.../Block/_stores/<kebab-name>/` | 1 блок |
| Shared | `app/stores/<kebab-name>/` | 2+ |

### Именование (stores)

| Что | Стиль | Пример |
|-----|--------|--------|
| Папка | **kebab-case** | `catalog-filter/` |
| Главный файл | **kebab-case**.ts | `catalog-filter.ts` |
| Store composable | **`use…Store`** | `export const useCatalogFilterStore = defineStore(...)` |

Как у [scripts](./scripts-structure.md): папка/файл kebab-case, идентификатор в коде — camelCase с префиксом `use` и суффиксом `Store`.

### Структура модуля

```text
app/stores/catalog-filter/
├── catalog-filter.ts      # defineStore, export useCatalogFilterStore
├── _constants/
├── _types/
├── _funcs/
├── _composables/          # тонкая обвязка вокруг store — по необходимости
└── _stores/               # разбиение на несколько defineStore — редко
```

Эталоны:

- Shared: [`app/stores/example-store/`](../app/stores/example-store/README.md)
- Блок: [`app/components/example/_stores/example-store/`](../app/components/example/_stores/example-store/README.md)

## Nuxt

- **`app/composables/`** — auto-import `use*` из **корневых** файлов; вложенные `_composables/` и папки `useFoo/useFoo.ts` — уточнить в `nuxt.config` (`imports.dirs`) при внедрении. До настройки — **явный import** из `~/composables/useCatalogFilter/useCatalogFilter`.
- **`app/stores/`** — auto-import не гарантирован; импорт `useXStore` из `~/stores/catalog-filter/catalog-filter`.

## Поток выноса

```mermaid
flowchart LR
  subgraph comp [Composable]
    B["_composables/useName/"] --> C{2+?}
    C -->|да| D["app/composables/useName/"]
  end
  subgraph store [Store]
    E["_stores/kebab-name/"] --> F{2+?}
    F -->|да| G["app/stores/kebab-name/"]
  end
```

## Ссылки

- [components-structure.md](./components-structure.md)
- [scripts-structure.md](./scripts-structure.md)
- [PLAN.md](./PLAN.md) §2