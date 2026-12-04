# `projectScripts`

Скрипты **проекта**, на которые ссылается [`package.json`](../package.json) (`pnpm run …`).

## Зачем

Отделить «официальные» задачи репозитория от:

- [`_localScripts/`](../_localScripts/README.md) — личные черновики (не в git).
- [`app/scripts/`](../app/scripts/README.md) — pure-функции **runtime** приложения (импорт из UI/BFF).

## Примеры задач

- prebuild / codegen
- проверка ссылок, sync assets
- обёртки над `graphify`, deploy-хелперы

## Подключение

```json
{
  "scripts": {
    "my-task": "node projectScripts/my-task.mjs"
  }
}
```

Предпочитайте **явные** расширения `.mjs`/`.ts` и `pnpm exec tsx` для TypeScript.

## Агентам

Новый повторяемый процесс для команды → сюда + запись в `package.json`. Разовый эксперимент → `_localScripts/`.