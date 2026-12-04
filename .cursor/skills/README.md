# Skills — канон `SKILL.md`

Workflows и политики по релевантности или явному вызову (`/skill-name`).

## Layout

Четыре домена, **плоские** папки модулей (без `util/`, `nuxt/`, `next/`, `backend/nest/` и т.п.):

```
skills/
  agent/           # git, lint, test, deploy, rule-authoring, grill, …
  backend/         # nest-rules, create-module, create-endpoint, …
  frontend/        # nuxt-rules, next-rules, auth-bff, create-component, …
  design/          # зарезервировано (пока часто .gitkeep)
```

Каждый модуль: `SKILL.md` (EN, канон) + `README.md` + `examples.md` (RU, для людей) — см. [`../docs/authoring-rules-and-skills.md`](../docs/authoring-rules-and-skills.md).

Обзор доменов и примеры имён: [`../docs/domains.md`](../docs/domains.md). Модули `agent/` — по одному `README.md` в каждой папке skill.

Always-on чат — в [`../rules/agent/`](../rules/agent/). Парные rules: [`../rules/frontend/`](../rules/frontend/), [`../rules/backend/`](../rules/backend/).

Деплой: `pnpm run deploy:agent <agent>` ([`../scripts/README.md`](../scripts/README.md)). Документация: [`../docs/README.md`](../docs/README.md).