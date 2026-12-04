# Примеры — create-composable

## Сценарий 1 — Список с фильтрами

**User:** На `/items` и `/account/items` один и тот же fetch и фильтры.

**Agent:** `app/composables/useItemList.ts` — `ref`/`computed`, `useApi().get`, без бизнес-логики в двух страницах.

## Сценарий 2 — Browser-only API

**User:** Composable читает `localStorage` при импорте.

**Agent:** Доступ к `localStorage` только внутри `onMounted` или `if (import.meta.client)` — иначе SSR упадёт.

## Сценарий 3 — Shared wizard state

**User:** Три шага checkout в разных URL.

**Agent:** Ключи `useState('checkout-step')` и навигация по маршрутам — см. `multi-step-state.md`, не Pinia «на всякий случай».
