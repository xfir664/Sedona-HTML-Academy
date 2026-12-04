# Test Policy — тесты затронутой области

## Зачем

После изменения поведения — прогон тестов проекта (узко, затем шире при необходимости); не ослаблять чужие падающие тесты молча.

## Когда агент опирается на модуль

- Правки runtime-кода или тестов с покрытием suite.
- **Пропуск:** Q&A, docs-only, конфиг без смены поведения.
- Pre-existing failures — сообщить, не «чинить» ослаблением assert.

## Канон

[SKILL.md](./SKILL.md) · discovery: [references/discovery.md](./references/discovery.md)

## Связанные модули

- [`lint-policy`](../lint-policy/SKILL.md) — grinding-loop для повторных прогонов.
- [`shell-policy`](../shell-policy/SKILL.md) — narrow test Tier A, full suite может быть B.
- [`debug-policy`](../debug-policy/SKILL.md) — verify после фикса бага.

## Справочник

Примеры: [examples.md](./examples.md)
