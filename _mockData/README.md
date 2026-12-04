# `_mockData`

Тестовые и отладочные данные: JSON, TS-константы, снимки ответов API.

## Зачем

- Быстрая вёрстка без бэкенда.
- Фикстуры для Vitest / Playwright в [`tests/`](../tests/README.md).
- Подстановка в `_localScripts/` и dev-only ветки (не в прод без флага).

## Организация

```text
_mockData/
├── catalog/
│   └── list.json
├── api-snapshots/
│   └── get-user-200.json
└── README.md
```

- Имена папок — **kebab-case** или по домену (`catalog/`, `auth/`).
- Без реальных PII и прод-секретов; обезличенные id.

## Использование

```typescript
import list from "~/../_mockData/catalog/list.json";
```

Или динамический import только в `import.meta.dev` / тестах.

Перенос в прод-контракт → типы в `app/types/`, маппинг в `app/scripts/`.