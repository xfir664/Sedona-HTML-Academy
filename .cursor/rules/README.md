# Rules — канон `.mdc`

Cursor project rules: короткие ограничения, `alwaysApply` или `globs`.

## Layout

Четыре домена, **плоские** папки модулей (без вложенных `util/`, `nest/` и т.д.):

```
rules/
  agent/           # always-on чат (Поехали, чеклист)
  backend/         # nest-project, testing, public-api-errors, …
  frontend/        # bff-core, nuxt-*, next-*, vue-component, html-semantics, …
  design/          # зарезервировано (пока часто .gitkeep)
```

Каждый модуль: `*.mdc` (EN, канон) + `README.md` + `examples.md` (RU, для людей) — см. [`../docs/authoring-rules-and-skills.md`](../docs/authoring-rules-and-skills.md).

Обзор доменов: [`../docs/domains.md`](../docs/domains.md). Skills: [`../skills/README.md`](../skills/README.md).

Деплой: `pnpm run deploy:agent cursor` → `output/.cursor/` в репозитории канона. В шаблон — копирование из `output/` или плоские `.mdc` в `*-template/.cursor/rules/` отдельным шагом.