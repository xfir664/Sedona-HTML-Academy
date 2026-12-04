# `server/scripts`

Pure-функции для **Nitro/BFF**: маппинг upstream → public JSON, парсинг, валидация.

## Схема = `app/scripts/`

Та же колокация, что на клиенте — см. [`docs/app/scripts-structure.md`](../../docs/app/scripts-structure.md) и [`docs/app/colocation-naming.md`](../../docs/app/colocation-naming.md).

| Потребители | Путь |
|-------------|------|
| Один handler / middleware | `server/api/.../ _funcs/` colocated **или** импорт из соседней папки route |
| **2+** server-файла | `server/scripts/<kebab-name>/<kebab-name>.ts` |

```text
server/scripts/map-catalog-response/
├── map-catalog-response.ts
├── _types/
└── _funcs/
```

Экспорт: `camelCase` function; папка/файл: **kebab-case**.

## Импорт

```typescript
import { mapCatalogResponse } from "~~/server/scripts/map-catalog-response/map-catalog-response";
```

(Уточните alias проекта: `~/server/...` / `~~/server/...`.)

## Тесты

`*.spec.ts` рядом с модулем или в [`tests/`](../tests/README.md) integration tier.

## Не путать

| Папка | Роль |
|--------|------|
| `server/scripts/` | Runtime BFF helpers |
| [`projectScripts/`](../../projectScripts/README.md) | pnpm tooling |
| [`_localScripts/`](../../_localScripts/README.md) | Личные черновики |