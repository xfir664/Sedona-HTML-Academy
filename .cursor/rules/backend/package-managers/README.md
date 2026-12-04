# Package Managers — pnpm по умолчанию

## Зачем

Избежать смешивания lockfile и неверных команд install/build: выбор менеджера по артефактам в корне репозитория, для шаблона Nest — **pnpm**.

## Когда агент опирается на модуль

- Перед **`pnpm install`**, **`npm install`**, **`yarn`**, **`bun`**, **`build`**, добавлением зависимостей.
- Пользователь просит «установи пакет» без указания менеджера.
- Rule **alwaysApply: true** — проверять lockfile в корне проекта, не предлагать npm/yarn при наличии `pnpm-lock.yaml`.

## Канон

[../package-managers.mdc](./package-managers.mdc)

## Связанные модули

- [`lint-after-edits`](../lint-after-edits/README.md) — `pnpm lint:check` из корня.
- [`testing`](../testing/README.md) — `pnpm test`, `pnpm build`.
- [`nest-project`](../nest-project/README.md) — стек шаблона (pnpm в skill nest-rules).

## Справочник

Примеры диалогов: [examples.md](./examples.md).
