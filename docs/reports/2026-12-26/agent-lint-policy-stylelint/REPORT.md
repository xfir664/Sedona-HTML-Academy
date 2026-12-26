# Agent: несколько линтеров в lint-policy и чеклисте

## Цель

Агент после правок запускает не только `pnpm lint:check` (ESLint), но и другие скрипты вроде `pnpm stylelint:check`, и отражает все в **Линтер:** чеклиста.

## Сделано

- `skills/agent/lint-policy/` — discovery + SKILL: секция Multiple linters, отчёт по нескольким командам.
- `rules/frontend/lint-after-edits.mdc` — таблица ESLint / Stylelint, когда что гонять.
- `rules/backend/lint-after-edits.mdc` — отсылка к discovery для доп. скриптов.
- `rules/agent/chat-closing-checklist/` — items.md + chat-closing-checklist.mdc.

## Как проверить

После правки `app/assets/styles/nuxt-ui.css` агент в чеклисте указывает, например:  
`pnpm lint:check — ок; pnpm stylelint:check — ок`.
