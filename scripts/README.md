# `projectScripts`

Скрипты **проекта**, на которые ссылается [`package.json`](../package.json) (`pnpm run …`).

## Зачем

Отделить «официальные» задачи репозитория от:

- [`_localScripts/`](../_localScripts/README.md) — личные черновики (не в git).
- [`app/scripts/`](../app/scripts/README.md) — pure-функции **runtime** приложения (импорт из UI/BFF).

## Подпапки

- [`git/`](git/README.md) — локальные git-алиасы (`git sw`), проверка чистого дерева.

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

Новый **повторяемый** процесс для команды → сюда + одна запись в `package.json`.  
**Разовый** эксперимент, быстрая проверка теории, черновик агента → [`_localScripts/`](../_localScripts/README.md) (**без** `package.json`).

Политика: [docs/feedback/entries/2026-12-08-local-scripts-folder-policy.md](../docs/feedback/entries/2026-12-08-local-scripts-folder-policy.md).
