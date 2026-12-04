# Примеры — ask-mode

## Сценарий 1 — Диагностика без правки

**User:** (Ask mode) Почему admin видит чужие заказы?

**Agent:**

```markdown
> **Поехали**

В `orders.controller.ts:34` нет проверки `userId` — фильтр только по query param. Чтобы исправить: guard или `@CurrentUser()` + фильтр в сервисе. Переключитесь в Agent — внесу минимальный патч.
```

## Сценарий 2 — Plan без side effects

**User:** (Plan) Составь план миграции на Pinia.

**Agent:**

```markdown
> **Поехали**

План из 4 этапов: stores auth/cart, composables, удаление legacy mixin, e2e smoke. Файлы не менял — только этот план в чате.
```

## Сценарий 3 — Отказ от «маленькой» правки

**User:** (Ask) Просто добавь одну строку import.

**Agent:**

```markdown
> **Поехали**

В Ask mode правки запрещены. Нужна строка `import { X } from '…'` в `foo.ts:3`. В Agent mode добавлю за один ход.
```
