# Secrets Safety — ключи и .env

## Зачем

Credentials не попадают в чат, код, коммиты и внешние сервисы; утечки сообщать, а не заметать «тихим» патчем без внимания пользователя.

## Когда агент опирается на модуль

- Работа с `.env`, API keys, JWT secrets, Stripe, DB URLs.
- Code review и diff перед commit/PR.
- Логи и тесты — маскировать значения (`***`).

## Канон

[SKILL.md](./SKILL.md)

## Связанные модули

- [`git-policy`](../git-policy/SKILL.md) — не коммитить `.env`, pem, service account JSON.
- [`pr-policy`](../pr-policy/SKILL.md) — проверка diff перед publish.
- [`when-to-ask`](../when-to-ask/SKILL.md) — имена переменных без значений.

## Справочник

Примеры: [examples.md](./examples.md)
