# Примеры — testing

## Сценарий 1 — Nitro handler

**User:** Unit-тест на `server/api/user.get.ts`.

**Agent:**

```markdown
> **Поехали**

Логику маппинга upstream вынес в `mapUpstreamUser.ts` + unit spec. Handler `server/api/user.get.ts` — только e2e или API integration (Playwright request).
```

## Сценарий 2 — Composable

**User:** Покрой `useFilters`.

**Agent:** Vitest + helper setup; без полного Nuxt app, если достаточно изоляции — см. testing.mdc и testing-seams.

## Сценарий 3 — Flaky e2e после reload

**User:** Тест падает сразу после navigation.

**Agent:** Ждать гидратацию через `expect(...).toPass()` или стабильный селектор — `e2e-and-api.md`, не sleep наугад.
