# Примеры — create-component

## Сценарий 1 — Новый UI-kit

**User:** Нужен badge для статуса заказа.

**Agent:**

```markdown
> **Поехали**

Сверился с component-registry: `MyBadge` уже есть — расширил проп `variant`, новый компонент не создавал. Если бы не было — `app/components/UI/MyBadge/` + `_badge.config.scss` по create-component.
```

## Сценарий 2 — Модалка подтверждения

**User:** Сделай отдельный компонент модалки с нуля.

**Agent:** Новый primitive не создаю — оболочка через `State/AppModal` и слот контента; см. шаг «Модалка» в SKILL.

## Сценарий 3 — Feature-компонент

**User:** `ProductCard` разросся — вынеси поля.

**Agent:** Папка `app/components/Catalog/ProductCard/` с `ProductCard.vue` и локальным `productCardFields.ts`; при 2+ потребителях helper — в `app/composables/` (`clean-code`).
