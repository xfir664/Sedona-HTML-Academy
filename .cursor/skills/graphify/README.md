# Graphify (agent skill)

## Зачем

[Graphify](https://github.com/Graphify-Labs/graphify) строит **локальный граф зависимостей** (imports, calls, references) и даёт CLI `query` / `path` / `explain`, чтобы агент **не читал проект файл за файлом** без карты.

## Когда подключать skill

- Незнакомый модуль, рефакторинг с цепочкой импортов, «кто вызывает X».
- Песочница `output/client` или любой app в монорепо.

## Когда не нужен

- Правки только в `docs/`, `rules/`, `skills/` без кода приложения.
- Мелкая правка в одном известном файле.

## Установка инструмента (разработчик)

```bash
uv tool install graphifyy
```

## Установка в проект (Cursor)

Из корня **приложения** (не обязательно корень `.new-ai-rules`):

```bash
graphify install --platform cursor --project
graphify extract . --code-only
```

Добавить `graphify-out/` в `.gitignore` приложения.

## Канон

Полная процедура для агента — [`SKILL.md`](SKILL.md).

## Связанное

- Upstream после `install` кладёт `.cursor/rules/graphify.mdc` (может быть `alwaysApply: true` — осознанно решайте для монорепо).
- [`examples.md`](examples.md) — сценарии.