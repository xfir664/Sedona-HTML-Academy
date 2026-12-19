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
  find-skills/     # поиск и установка skills с skills.sh (README + examples)
  founder-*/       # пакет jakeschincariol/founder-skill (бизнес-идея, не код витрины)
  rust-anything/   # порт/миграция на Rust (erkamyaman/rust-anything)
```

**Founder pack** (в корне `skills/`, не в `agent/`): у каждого модуля `SKILL.md` (EN, upstream) + `README.md` + `examples.md` (RU). Обзор порядка: [`founder-board/README.md`](founder-board/README.md). Установка пакета: [`find-skills/README.md`](find-skills/README.md).

Каждый модуль: `SKILL.md` (EN, канон) + `README.md` + `examples.md` (RU, для людей) — см. [`../docs/authoring-rules-and-skills.md`](../docs/authoring-rules-and-skills.md).

Обзор доменов и примеры имён: [`../docs/domains.md`](../docs/domains.md). Модули `agent/` — по одному `README.md` в каждой папке skill.

Always-on чат — в [`../rules/agent/`](../rules/agent/). Парные rules: [`../rules/frontend/`](../rules/frontend/), [`../rules/backend/`](../rules/backend/).

Деплой: `pnpm run deploy:agent <agent>` ([`../scripts/README.md`](../scripts/README.md)). Документация: [`../docs/README.md`](../docs/README.md).
