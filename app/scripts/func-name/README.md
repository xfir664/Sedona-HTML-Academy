# `func-name` — эталон модуля в `app/scripts`

Папка и главный файл: **kebab-case** (`format-catalog-price/format-catalog-price.ts`).

Экспорт в коде: **camelCase** (`export function formatCatalogPrice`).

| Файл / папка | Роль |
|----------------|------|
| **`func-name.ts`** | Публичные `export` для импорта из компонентов/composables |
| **`_funcs/`** | Приватные части; внутри — снова папки **kebab-case** и та же схема `_…` |
| **`_constants/`**, **`_types/`**, **`_interface/`** | Только для этого модуля |

Не создавайте пустые `_…` «про запас».

Та же логика в блоке: `components/.../Block/_funcs/func-name/`.

Док: [`docs/app/scripts-structure.md`](../../../docs/app/scripts-structure.md).