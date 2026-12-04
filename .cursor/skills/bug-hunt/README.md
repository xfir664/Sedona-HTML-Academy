# Bug Hunt — поиск багов и security-проблем

## Зачем

Один вход для агента: понять **тип проверки** (тесты, ревью диффа, security в коде, in-scope pentest) и подключить **канон** + при необходимости **vendor** [claude-bughunter](./services/claude-bughunter/) без загрузки всех 85 skills.

## Когда вызывать

- «Найди баги», «security audit», «проверь BFF/auth», «OWASP», «уязвимости»
- Перед релизом storefront или API — статический security-проход по репо
- **Не** подменяет `pnpm test` — см. [`test-policy`](../agent/test-policy/SKILL.md)

## Когда не нужен

- Чистый рефакторинг без security-запроса
- Оффенсив против чужого продакшена без scope

## Структура

| Путь | Назначение |
|------|------------|
| [SKILL.md](./SKILL.md) | Канон (EN) |
| [services/](./services/README.md) | Подключённые бандлы (`claude-bughunter`, …) |
| [references/](./references/engagement-modes.md) | Режимы + маршруты на `hunt-*` |

## Связанные модули

- [`secrets-safety`](../agent/secrets-safety/SKILL.md), [`debug-policy`](../agent/debug-policy/SKILL.md)
- [`claude-bughunter/CANON.md`](./services/claude-bughunter/CANON.md) (канон: `skills/bug-hunt/services/claude-bughunter/CANON.md`)

## Примеры

[examples.md](./examples.md)