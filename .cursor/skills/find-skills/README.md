# Find Skills — поиск и установка skills

## Зачем

Мета-skill для агента: найти готовый skill в экосистеме [skills.sh](https://skills.sh/), проверить качество (установки, источник) и установить через **Skills CLI** (`npx skills`).

Не заменяет предметные skills (Nuxt, тесты, founder-pack) — только **навигатор по каталогу**.

## Когда подключать skill

- Пользователь спрашивает: «есть skill для …», «найди skill», «установи skill».
- Нужно расширить агента пакетом с skills.sh, а не писать правила с нуля.

## Когда не нужен

- Обычный how-to по коду проекта без установки нового пакета.
- Задача уже покрыта skill из `.cursor/skills/` (graphify, nuxt-rules, founder-* и т.д.).

## Канон

Полная процедура для агента — [`SKILL.md`](SKILL.md).

## Команды (кратко)

```bash
npx skills find <запрос>
npx skills add <owner/repo> -g -y
npx skills update
```

## Связанное

- Пакет **founder-*** в `.cursor/skills/founder-*` — пример установки через `npx skills add jakeschincariol/founder-skill`.
- [`examples.md`](examples.md) — сценарии диалога.
