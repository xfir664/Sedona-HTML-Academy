# Git Policy — безопасный git

## Зачем

Агент не коммитит и не пушит сам; без force, обхода hooks и изменения `git config` — только по явной просьбе пользователя.

## Когда агент опирается на модуль

- **Каждое** завершение работы с локальными изменениями (напомнить, что commit не делался).
- Явный запрос «закоммить» / «запушить» — следовать протоколу (status, diff, log, HEREDOC message).
- Amend и force — только при выполнении всех условий из skill.

## Канон

[SKILL.md](./SKILL.md) · сообщения: [references/commit-messages.md](./references/commit-messages.md)

## Связанные модули

- [`pr-policy`](../pr-policy/SKILL.md) — push в контексте PR по запросу.
- [`secrets-safety`](../secrets-safety/SKILL.md) — не коммитить `.env` и ключи.
- [`ask-mode`](../ask-mode/SKILL.md) — без commit в read-only.

## Справочник

Примеры: [examples.md](./examples.md)
