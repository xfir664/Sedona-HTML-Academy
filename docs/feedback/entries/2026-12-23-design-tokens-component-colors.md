# Design tokens: цвета по элементам, не через «базовый» текст

**Статус:** open  
**Дата:** 2026-12-23  
**Автор:** команда / feedback  
**Область:** client | docs | .cursor-local

## Контекст

Доработка стайлгайда Sedona в `app/assets/styles/_tokens.scss`: семантика для кнопок, инпутов, селекта, иконок.

## Наблюдение

- **Базовые цвета текста** (`--ds-c-text-base`, `--ds-c-text-secondary`, `--ds-c-text-primary`) описывают типографику страницы (основной / дополнительный / на фоне).
- У **интерактивных элементов** цвета могут **не совпадать** с текстом body и **меняться независимо** (hover, focus, disabled, другой макет).
- Поэтому для кнопок, полей ввода, селекта и т.п. заводят **отдельные токены** с привязкой к **палитре-примитивам** (`--ds-c-black`, `--ds-c-white`, `--ds-c-gray-dark`, …), а не к `--ds-c-text-*`.

Пример (кнопка — текст по состояниям):

```scss
--ds-c-btn-text-base: var(--ds-c-white);
--ds-c-btn-text-base-hover: var(--ds-c-white);
// … focus, active, disable
```

Пример (инпут — значение в поле):

```scss
--ds-c-input-text-base: var(--ds-c-black);
--ds-c-input-text-base-hover: var(--ds-c-black);
// …
```

**Не делать:** `--ds-c-input-text-base: var(--ds-c-text-base)` и аналоги, если цель — независимая эволюция UI-элементов.

## Вопрос / что обсудить

- Зафиксировать правило в `.cursor/rules/frontend/scss-styling/scss-styling.mdc` или `design-system` skill?
- Нужен ли короткий чеклист в `docs/design-tokens-sedona.md` (слои: палитра → text → btn/input/select)?
- Для алиасов legacy (`--ds-c-icon-basic` и т.д.) — всегда в палитру или допустима цепочка внутри одного блока (icon)?

## Предложение

### Политика (черновик)

1. **Палитра** (`--ds-c-blue-500`, `--ds-c-neutral-100`, …) — единственный источник HEX.
2. **`--ds-c-text-*`** — только для текстового контента (заголовки, абзацы, подписи на фоне).
3. **Компонентные блоки** (`Btn`, `Input`, `Select`, `Icon`, …) — свои `--ds-c-{component}-*` по состояниям (`default`, `hover`, `focus`, `active`, `disable`), значения через `var(--ds-c-*)` **примитивов**, не через `--ds-c-text-*`, если нет явного требования «как у body».
4. При смене цвета кнопки/поля править **только** блок компонента (и при необходимости палитру), не трогая `--ds-c-text-base`.

### Артефакты (после согласования)

- Правка rule/skill + обновление `docs/design-tokens-sedona.md`.
- Агент при добавлении токенов не связывает input/btn цвета с `--ds-c-text-*` по умолчанию.

## Ссылки

- `app/assets/styles/_tokens.scss` — секции Text, Btn Text, Input text, Select, Icon
- `docs/reports/2026-12-23/sedona-tokens-styleguide/REPORT.md`
- `app/assets/styles/text.md` — заметки по Figma

---

## Решение (заполнить при закрытии)

**Статус:**  
**Итог:**