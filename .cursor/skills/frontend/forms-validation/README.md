# Forms validation (skill)

## Зачем

Одна Zod-схема на клиенте и в BFF: `safeParse`, HTTP 422 с `errors` для полей, submit только на same-origin `/api/*`.

## Когда агент опирается на модуль

- Новая форма с POST на `/api/*` или (реже) Server Action с тем же payload
- Нужен контракт [`api-error-contract.md`](../../../rules/frontend/public-api-errors/references/api-error-contract.md)
- Multi-step или публичный лид

## Когда не применять

- Login шаблона без запроса на Zod
- Admin UI с готовым `useFormValidation` — следовать проекту

## Канон

Шаги Nuxt/Next и RHF opt-in: [SKILL.md](./SKILL.md).

## Связанные модули

- [`forms-shared-schema.md`](references/forms-shared-schema.md)
- [`bff-proxy`](../bff-proxy/SKILL.md) — handler для POST
- [`browser-qa`](../browser-qa/SKILL.md) — invalid/valid submit

## Справочник

Примеры: [examples.md](./examples.md)
