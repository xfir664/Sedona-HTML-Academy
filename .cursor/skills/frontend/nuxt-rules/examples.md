# Примеры — nuxt-rules

## Сценарий 1 — Авто-импорты

**User:** Зачем `ref` не импортируется из `vue`?

**Agent:** В Nuxt `ref`, `computed`, `navigateTo`, `useFetch` и др. — авто-импорт; ручной import дублирует и ломает конвенцию шаблона (см. `SKILL.md`).

## Сценарий 2 — Контакты в футере

**User:** Захардкодь телефон в `AppFooter`.

**Agent:** Телефон из `useSitePublic()` / `runtimeConfig.public.site`, не строкой в шаблоне — см. `references/architecture.md`.

## Сценарий 3 — SSR и module-level state

**User:** Вынес `const list = ref([])` в отдельный `.ts` вне setup.

**Agent:** На SSR module-level `ref`/`reactive` утечёт между запросами; состояние — в composable или в `<script setup>` страницы/компонента.

## Сценарий 4 — Pinia vs composable

**User:** Положи корзину в Pinia на одной странице.

**Agent:** Pinia — для глобального состояния (auth, ui); локальный список на одной странице — composable; критерии — `references/pinia.md` и `architecture.md`.
