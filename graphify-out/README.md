# `graphify-out/`

Локальный индекс **[Graphify](https://github.com/Graphify-Labs/graphify)** (граф зависимостей кода).

## Содержимое (после `graphify extract .`)

- `graph.json`, `GRAPH_REPORT.md`, `graph.html`

## Git

Артефакты **не коммитить** (см. `.gitignore`). Этот README — ориентир в пустой папке.

## Команды

```bash
graphify extract . --code-only
graphify query "who imports useCatalogFilter"
```

Skill: `skills/graphify/` в `.new-ai-rules`.