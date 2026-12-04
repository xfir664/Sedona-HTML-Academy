# Примеры — testing-core

## Сценарий 1 — Unit mapper

**User:** Покрой тестами publicClientError.

**Agent:**

```markdown
> **Поехали**

Добавил `publicClientError.spec.ts` рядом с `publicClientError.ts` — ветки 422, 502, transport.
```

## Сценарий 2 — Без лишнего RTL

**User:** Напиши тест на MyBtn.

**Agent:**

```markdown
> **Поехали**

RTL для кнопки без логики не писал — UI-kit; тест нужен только если появится ветвление или a11y-regression по задаче.
```

## Сценарий 3 — Handler seam

**User:** Unit-тест route.ts.

**Agent:**

```markdown
> **Поехали**

Вынес pure map из handler; integration — Playwright request tier, не Vitest import `route.ts`.
```
