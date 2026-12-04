# Microcopy and marketing text

Ideas from awesome `writing-copy`. Template tone — neutral business, **ru** by default.

## CTA

- Action verb: «Войти», «Отправить заявку», not «OK»
- One primary per block; secondary — outline, no competing «Buy» / «Learn more» side by side

## Errors and validation

- Field: what to fix («Укажите email в формате name@example.com»), not «Invalid input»
- Form / API: [`getPublicClientErrorMessage`](../../../../rules/frontend/public-api-errors/references/api-error-contract.md), no stack trace
- 422: show `errors[field]` from BFF

## Empty states

- Heading + one sentence “what’s next” + action (link or button)
- Not «Нет данных» without context

## SEO snippets

`description` — benefit + keyword, no CAPS or clickbait; see [`seo-audit-checklist.md`](./seo-audit-checklist.md).