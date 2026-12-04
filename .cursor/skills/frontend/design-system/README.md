# Дизайн-система (skill)

## Зачем

Единый источник правды для токенов, типографики, анимаций и тёмной темы — примитивы в `_tokens.scss`, семантика в компонентах через `var(--…)`.

## Когда агент опирается на модуль

- Новый цвет, отступ, тень, z-index или duration
- Dark mode для семантического токена
- Связь SCSS-токенов с `_config.scss` UI-компонента

## Канон

Архитектура каталогов и чеклист добавления токена: [SKILL.md](./SKILL.md).

## Связанные модули

- [`references/semantic-tokens.md`](references/semantic-tokens.md)
- [`ui-ux-design`](../ui-ux-design/SKILL.md) — padding/focus в компонентах, не архитектура токенов
- Stack `scss-styling.mdc` (Nuxt) / глобальные стили Next в `next-rules`

## Справочник

Примеры: [examples.md](./examples.md)
