# Чистый код — общее (rule)

## Зачем

Длина функции: **ESLint проекта** (в т.ч. `*.vue` / `*.tsx` / `*.jsx` по overrides), иначе **50**; колокация single-use у владельца, DRY при 2+ потребителях, JSDoc на экспортах.

## Когда

**alwaysApply:** true — любой TS/JS runtime; пути стека дополняют `clean-code.mdc` Nuxt/Next.

## Канон

Правила размера, колокации и DRY: [clean-code-core.mdc](./clean-code-core.mdc).

## Связанные модули

- [`nuxt-clean-code.mdc`](../nuxt-clean-code/nuxt-clean-code.mdc), [`next-clean-code.mdc`](../next-clean-code/next-clean-code.mdc)
- [`lint-after-edits.mdc`](../lint-after-edits/lint-after-edits.mdc) — `max-lines-per-function`

## Справочник

Примеры: [examples.md](./examples.md)
