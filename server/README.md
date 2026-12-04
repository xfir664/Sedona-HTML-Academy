# `server/` (Nitro)

Серверная часть Nuxt: BFF, [`server/api/`](../docs/repo/architecture.md), middleware, plugins.

## Структура

```text
server/
├── api/              # Route handlers (*.get.ts, …)
├── middleware/
├── plugins/
├── utils/            # Только если проект так заведёт; иначе server/scripts/
├── scripts/          # Pure functions BFF (как app/scripts/)
├── logs/             # Опционально — см. logs/README.md
└── composables/      # Server-only composables Nitro (если появятся)
```

## BFF

- Браузер ходит на **same-origin** `/api/*`.
- Upstream URL и ключи — **только** server env, не `public`.
- Политика ошибок — канон `bff-nitro` / `public-api-errors` в rules-репо.

## Nest не обязателен

Nitro может проксировать любой API. Отдельный Nest-репозиторий не требуется.

## Скрипты

См. [`server/scripts/README.md`](./scripts/README.md) — та же colocation, что [`app/scripts/`](../app/scripts/README.md).

Док: [`docs/repo/server.md`](../docs/repo/server.md), [`docs/repo/architecture.md`](../docs/repo/architecture.md).