# Примеры — clean-code

## Сценарий 1 — Composable на двух страницах

**User:** Один и тот же `useCart` в catalog и checkout.

**Agent:**

```markdown
> **Поехали**

Composable `useCart` используется в двух страницах — вынес в `app/composables/useCart.ts`. Хелпер только для `ProductCard` — в папке компонента.
```

## Сценарий 2 — Преждевременная папка UI

**User:** Создай `MyBtn/MyBtn.vue` для одной кнопки на landing.

**Agent:** Если это не kit — feature-компонент одним SFC или существующий `MyBtn`; папка UI — по create-component для переиспользуемого `My*`.

## Сценарий 3 — Pure mapper

**User:** Функция форматирования даты в composable.

**Agent:** Без Vue-реактивности — `app/utils/formatDate.ts` при 2+ потребителях; имя файла = имя экспорта.
