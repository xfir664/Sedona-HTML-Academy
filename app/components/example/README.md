# `example` — эталон колокации

Не страница продакшена. Показывает, **какие `_…` папки бывают** у блока; создавайте только те, что реально нужны.

Полное описание: [`docs/app/components-structure.md`](../../../docs/app/components-structure.md).

| Папка | Кратко |
|--------|--------|
| `_components/` | Приватные дочерние Vue (ручной import) |
| `_composables/` | `useName/useName.ts` — [`_composables/README.md`](./_composables/README.md) |
| `_constants/` | Константы блока |
| `_funcs/` | Pure-функции: `kebab-name/kebab-name.ts` + `_…` ([`_funcs/README.md`](./_funcs/README.md)) |
| `_interface/` | Object interfaces |
| `_stores/` | `kebab-name/` store — [`_stores/README.md`](./_stores/README.md) |
| `_styles/` | SCSS partials блока |
| `_types/` | type / union / alias |

`example.vue` — заглушка; реальный блок называется как папка: `BlockName/BlockName.vue`.