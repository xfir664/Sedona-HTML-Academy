# Shell Policy — команды и tier’ы

## Зачем

Не зависать на dev/watch и тяжёлых build; lint/test — без спроса на каждый прогон; install и миграции — один раз спросить с объяснением и лимитом времени.

## Когда агент опирается на модуль

- Любой запуск shell: lint, test, tsc, git read-only, install, build.
- **Tier A** — run без approval ([`when-to-ask`](../when-to-ask/SKILL.md) согласован).
- **Tier B** — спросить один раз.
- **Tier C** — dev/watch не стартовать без явной просьбы пользователя.

## Канон

[SKILL.md](./SKILL.md) · [references/tiers.md](./references/tiers.md)

## Связанные модули

- [`lint-policy`](../lint-policy/SKILL.md) — lint как Tier A.
- [`test-policy`](../test-policy/SKILL.md) — узкие тесты Tier A, full suite может быть B.
- [`ask-mode`](../ask-mode/SKILL.md) — без side-effect команд.

## Справочник

Примеры: [examples.md](./examples.md)
