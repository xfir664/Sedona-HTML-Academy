# Clean Code — пути и колокация (Nuxt)

## Зачем

Куда класть utils, composables, types; колокация UI и feature-компонентов; порог **2+** потребителей для выноса в `app/composables/` и `app/utils/`.

## Когда агент опирается на модуль

- Рефакторинг «разросшегося» SFC или дублирования между страницами.
- Новый helper, type, composable — выбор каталога.
- Rule **alwaysApply: true** — при планировании структуры файлов.

## Канон

[nuxt-clean-code.mdc](./nuxt-clean-code.mdc) · общее: [clean-code-core.mdc](../clean-code-core/clean-code-core.mdc).

## Связанные модули

- [`app-colocation`](../app-colocation/README.md) — `_constants` / `_interface` / `_funcs`, `docs/app/*`.
- [`nuxt-project`](../nuxt-project/README.md) — page vs composable vs store.
- [`create-composable`](../../../skills/frontend/create-composable/SKILL.md), [`create-component`](../../../skills/frontend/create-component/SKILL.md).
- [`vue-component`](../vue-component/README.md) — тонкий SFC.

## Справочник

Примеры: [examples.md](./examples.md)
