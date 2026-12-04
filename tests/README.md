# `tests/`

Автотесты проекта (когда подключены Vitest / Playwright).

## Пирамида (канон)

| Слой | Где |
|------|-----|
| Unit | `*.spec.ts` рядом с `app/scripts/`, pure utils |
| Integration | `tests/integration/` |
| E2E / API | `tests/e2e/` |

См. rules `testing-core` / `nuxt-testing` в `.new-ai-rules`.

## Фикстуры

Данные — [`_mockData/`](../_mockData/README.md); не дублировать большие JSON в `tests/`, если уже есть в `_mockData`.

## Команды

Добавить в `package.json`, когда настроите, например: `pnpm test`, `pnpm test:e2e`.