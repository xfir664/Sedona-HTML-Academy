# Testing — пирамида тестов (Nuxt)

## Зачем

Tier unit / component / API integration / e2e; не импортировать Nitro `.get.ts` в Vitest; Playwright `toPass()` до гидратации; red flags и каталоги тестов.

## Когда агент опирается на модуль

- Новый mapper, composable, UI-поведение, BFF handler, login flow.
- Пользователь просит тесты или перед push нужен чек.
- Rule **alwaysApply: true** — учитывать при существенных изменениях.

## Канон

[nuxt-testing.mdc](./nuxt-testing.mdc) · e2e/API: [`e2e-and-api.md`](../../../skills/frontend/nuxt-rules/references/e2e-and-api.md) · общее: [`testing-core.mdc`](../testing-core/testing-core.mdc), [`testing-seams.md`](../testing-core/references/testing-seams.md).

## Связанные модули

- [`bff-nitro`](../bff-nitro/README.md) — handler не в unit без выноса логики.
- [`code-review`](../nuxt-code-review/README.md) — чеклист тестов при ревью.
- [`nuxt-rules`](../../../skills/frontend/nuxt-rules/SKILL.md) — composables и Nitro.

## Справочник

Примеры: [examples.md](./examples.md)
