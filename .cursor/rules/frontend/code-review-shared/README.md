# Code Review — общее (rule)

## Зачем

Единый формат ответа ревью и **критерии проверки** (review criteria): безопасность, TS, тесты, публичные ошибки — без привязки к стеку. В чат **не** копируют список критериев целиком; в конце ответа — `## Чеклист` хода (chat-closing), это не review criteria.

## Когда

**alwaysApply:** false (opt-in) — по запросу «ревью», «code review», перед merge критичных PR.

## Канон

Формат и criteria: [code-review-shared.mdc](./code-review-shared.mdc).

## Связанные модули

- [`nuxt-code-review.mdc`](../nuxt-code-review/nuxt-code-review.mdc), [`next-code-review.mdc`](../next-code-review/next-code-review.mdc) — stack-пункты
- [`public-api-errors.mdc`](../public-api-errors/public-api-errors.mdc)

## Справочник

Примеры: [examples.md](./examples.md)
