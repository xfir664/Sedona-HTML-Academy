# Code Review — чеклист Nuxt/Vue

## Зачем

Opt-in ревью: архитектура Vue, стили, реактивность, TypeScript, AppLoading/AppError, Nitro-тесты — поверх общего [`code-review-shared`](../code-review-shared/code-review-shared.mdc).

## Когда агент опирается на модуль

- Пользователь просит code review, PR review, «проверь diff».
- Rule **alwaysApply: false** — подключать явно или по запросу.

## Канон

[nuxt-code-review.mdc](./nuxt-code-review.mdc) · формат ответа: [`code-review-shared.mdc`](../code-review-shared/code-review-shared.mdc).

## Связанные модули

- [`vue-component`](../vue-component/README.md), [`clean-code`](../nuxt-clean-code/README.md), [`testing`](../nuxt-testing/README.md).
- [`bff-nitro`](../bff-nitro/README.md) — security ошибок BFF.
- [`nuxt-rules`](../../../skills/frontend/nuxt-rules/SKILL.md).

## Справочник

Примеры: [examples.md](./examples.md)
