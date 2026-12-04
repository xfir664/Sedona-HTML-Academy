# Примеры — component-registry

## Сценарий 1 — Select

**User:** Создай компонент выпадающего списка.

**Agent:**

```markdown
> **Поехали**

Нужен select — в реестре уже есть `MySelect` / `MySelectOption`, расширяю пропсы, новый компонент не создаю.
```

## Сценарий 2 — Второй MyBtn

**User:** `MyButton` с другими стилями.

**Agent:** Использовать `MyBtn` + variant/className или доп. ключ в `_btn.config.scss`; не плодить `MyButton`.

## Сценарий 3 — Loading state

**User:** Свой спиннер на каждой странице.

**Agent:** `State/AppLoading` из реестра Layout/State — единый паттерн загрузки.
