# Тестирование — общее (rule)

## Зачем

Пирамида: больше unit (Vitest рядом с кодом), меньше e2e; не mount каждого UI-kit; seams вместо импорта handlers.

## Когда

**alwaysApply:** true — новые utils, mappers BFF, schemas, нетривиальные hooks.

## Канон

Слои и обязательные кейсы: [testing-core.mdc](./testing-core.mdc).

## Связанные модули

- [`testing-seams.md`](references/testing-seams.md)
- [`skills/browser-qa`](../../../skills/frontend/browser-qa/SKILL.md) — smoke, не замена CI
- Stack `testing.mdc`

## Справочник

Примеры: [examples.md](./examples.md)
