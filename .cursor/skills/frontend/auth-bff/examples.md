# Примеры — auth-bff

## Сценарий 1 — Форма входа

**User:** Подключи login к Nest.

**Agent:** `POST /api/auth/login` в Nitro → upstream; клиент `useAuthStore().login` через `/api`; UI-ошибки — `getPublicClientErrorMessage`, не `FetchError.message`.

## Сценарий 2 — Sanctum из туториала

**User:** Поставь nuxt-auth-sanctum.

**Agent:** В этом стеке — BFF + Pinia + middleware `auth`; Sanctum/CSRF cookie и `useSanctumAuth` не используем (см. SKILL «Не использовать»).

## Сценарий 3 — 401 на защищённой странице

**User:** На `/account` гость видит пустую страницу.

**Agent:** `definePageMeta({ middleware: 'auth' })` и `auth.ts` → `navigateTo('/login')` при `!isAuthenticated`; опционально `me` через BFF после reload.
