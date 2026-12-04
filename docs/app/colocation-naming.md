# Именование модулей (краткая сводка)

Одна схема колокации (`_constants`, `_types`, `_funcs`, …) для **pure-функций**, **composables** и **stores**. Отличается только **имя папки и главного файла**.

## Таблица

| Вид | Папка / файл | Экспорт | 1 потребитель (блок) | 2+ потребителя |
|-----|----------------|---------|----------------------|----------------|
| **Pure-функция** | **kebab-case** `func-name/func-name.ts` | `camelCase()` `funcName()` | `components/.../Block/_funcs/func-name/` | `app/scripts/func-name/` |
| **Composable** | **`use` + Имя** `useCatalogFilter/useCatalogFilter.ts` | `useCatalogFilter()` | `components/.../Block/_composables/useCatalogFilter/` — **в т.ч.** [`example/_composables/useExample/`](../../app/components/example/_composables/useExample/) | `app/composables/useCatalogFilter/` |
| **Pinia store** | **kebab-case** `catalog-filter/catalog-filter.ts` | `useCatalogFilterStore` | `components/.../Block/_stores/catalog-filter/` | `app/stores/catalog-filter/` |

**Composable никогда в kebab-case** — ни в `app/composables/`, ни в `components/.../_composables/`.

**Pure-функция и store** — папка и `.ts` всегда **kebab-case**; имя в коде (`export function`, `use…Store`) — camelCase.

## Примеры путей

```text
# функции
app/components/example/_funcs/func-name/func-name.ts
app/scripts/format-catalog-price/format-catalog-price.ts

# composables (use + Имя везде одинаково)
app/components/example/_composables/useExample/useExample.ts
app/components/catalog/CatalogFilter/_composables/useCatalogFilter/useCatalogFilter.ts
app/composables/useCatalogFilter/useCatalogFilter.ts

# stores
app/components/example/_stores/example-store/example-store.ts
app/stores/catalog-filter/catalog-filter.ts
```

## Подробнее

- [scripts-structure.md](./scripts-structure.md) — `_funcs/`, `app/scripts/`
- [composables-and-stores-structure.md](./composables-and-stores-structure.md) — composables и stores
- [components-structure.md](./components-structure.md) — роуты, блоки, `global/`