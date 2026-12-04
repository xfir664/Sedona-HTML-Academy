# Менеджеры пакетов (rule)

## Зачем

Не смешивать npm/yarn/pnpm/bun — выбор по lockfile в корне; по умолчанию pnpm для новых проектов.

## Когда

**alwaysApply:** true — перед `install`, `add`, `build` и советами пользователю по зависимостям.

## Канон

Таблица lockfile → менеджер: [package-managers.mdc](./package-managers.mdc).

## Связанные модули

- [`lint-after-edits.mdc`](../lint-after-edits/lint-after-edits.mdc) — команды через тот же менеджер

## Справочник

Примеры: [examples.md](./examples.md)
