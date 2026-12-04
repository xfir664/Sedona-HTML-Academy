# BFF Route Handlers (Next rule)

## Зачем

`app/api/**/route.ts` как BFF: `NextResponse.json`, server-only env, 422 + `errors`, upstream log на сервере.

## Когда

**alwaysApply:** false — glob `**/app/api/**/route.ts` при работе с handlers.

## Канон

Пути и ошибки: [bff-routes.mdc](./bff-routes.mdc).

## Связанные модули

- [`rules/frontend/bff-core/bff-core.mdc`](../bff-core/bff-core.mdc)
- [`skills/frontend/bff-proxy`](../../../skills/frontend/bff-proxy/SKILL.md)
- [`next-rules/references/route-errors.md`](../../../skills/frontend/next-rules/references/route-errors.md)

## Справочник

Примеры: [examples.md](./examples.md)
