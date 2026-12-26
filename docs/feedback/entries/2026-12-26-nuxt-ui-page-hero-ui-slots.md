# Nuxt UI: `UPageHero` — слоты, `:ui`, merge и токены (`MainHero`)

**Статус:** resolved  
**Дата:** 2026-12-26  
**Автор:** команда / feedback  
**Область:** client | docs

## Контекст

При вёрстке [`MainHero`](../../../app/components/Main/MainHero/MainHero.vue) на `UPageHero` (@nuxt/ui ^4.13) столкнулись с:

- ожиданием, что `:ui.top` стилизует содержимое `#top`;
- тем, что `app.config` → `ui.container.base` не снимает `lg:py-40` у блока title/description;
- тем, что `heroUI.title` с `text-(--heading-2-font-size)` на `sm+` проигрывает `sm:text-7xl` из темы;
- вопросом, можно ли переопределить CSS-переменные вроде `--text-7xl` вместо локального `:ui`.

См. также: [2026-12-24-nuxt-ui-theme-overrides.md](./2026-12-24-nuxt-ui-theme-overrides.md) (header, `UContainer`, `@theme`).

## 1. Слот `#top` и ключ `ui.top`

**Факт:** слот `<template #top>` в `UPageHero` **есть** — контент рендерится сразу после корня.

**Факт:** в теме `.nuxt/ui/page-hero.ts` **нет** слота `top` / `bottom` в `slots` — только `root`, `container`, `header`, `title`, …

**Факт:** в runtime [`PageHero.vue`](../../../node_modules/@nuxt/ui/dist/runtime/components/PageHero.vue) слот вставляется **без обёртки** и **без** `props.ui?.top`:

```vue
<slot name="top" />
```

| Ожидание                       | Реальность                                            |
| ------------------------------ | ----------------------------------------------------- |
| `heroUI.top: "pt-[51px] …"`    | Ключ **игнорируется**                                 |
| Отступы у фона / welcome-блока | `class` на своём `<div>` внутри `#top` (или BEM/SCSS) |

## 2. Padding контейнера: `ui.container` vs `pageHero.container`

`UPageHero` оборачивает текст в `UContainer` с классами **слота `pageHero.container`** (дефолт: `py-24 sm:py-32 lg:py-40 …`), переданными через проп `class`:

```vue
<UContainer :class="ui.container({ class: props.ui?.container })" />
```

`app.config` → `ui.container.base` меняет **базу компонента `UContainer`**, но **не удаляет** `py-*` из темы page-hero на том же DOM-узле. `tailwind-merge` может оставить **оба** `lg:py-0` и `lg:py-40`; на breakpoint часто побеждает `lg:py-40`.

**Рабочие варианты:**

- Локально на герое: `heroUI.container` со сбросом на всех брейкпоинтах (`py-0 sm:py-0 lg:py-0`, при необходимости `gap-0`).
- Глобально: `app.config` → `ui.pageHero.slots.container` — строка без маркетинговых `py-*` или с нужными отступами.
- **Не** рассчитывать только на `ui.container.base` для снятия вертикального padding у `UPageHero`.

## 3. Типографика `title` / `description`: merge vs замена

Дефолт слота `title`: `text-5xl sm:text-7xl text-pretty tracking-tight font-bold text-highlighted` (`.nuxt/ui/page-hero.ts`).

Строка в `:ui.title` **склеивается** с дефолтом через `tailwind-merge`. Утилита `text-(--heading-2-font-size)` **не всегда** считается конфликтом с `sm:text-7xl` → на `sm+` может применяться шкала Nuxt UI / Tailwind.

**Полная замена** дефолтных классов слота — **функция** в `:ui` (replacer в tailwind-variants / Nuxt UI):

```ts
title: () =>
  "m-0 p-0 max-w-[620px] text-(--heading-2-font-size) leading-(--heading-2-line-height) font-bold uppercase",
description: () =>
  "m-0 p-0 text-(--text-lg-font-size) leading-(--text-lg-line-height)",
```

- **Строка** в `:ui.title` → merge с темой.
- **`() => "…"`** без использования аргумента → только ваша строка (цвета вроде `text-highlighted` с дефолта пропадают — добавить вручную при необходимости).
- Для line-height в проекте предпочтительно **`leading-(--token)`**, не второй `text-(--line-height)` (см. `app/config/ui-solid-button.ts`).

Альтернатива без replacer: явные responsive-утилиты того же типа (`sm:text-(--heading-2-font-size)`), если merge выкидывает `sm:text-7xl`.

## 4. CSS-переменные Tailwind / Nuxt UI

Классы `text-7xl`, `sm:text-7xl` опираются на **`--text-7xl`** и **`--text-7xl--line-height`** в теме Tailwind (подтягивается с `@import "@nuxt/ui"`).

Переопределение в [`nuxt-ui.css`](../../../app/assets/styles/nuxt-ui.css) → `@theme static { … }` — **глобально** для всех утилит с этим именем.

Для Sedona уже заданы семантические токены макета (`--heading-2-font-size`, `--text-lg-font-size`, …) в том же `@theme`. Для лендинга разумнее:

- локально `text-(--heading-2-*)` + `:ui` / `title: () => …`;
- **не** подгонять глобально `--text-7xl` под один блок, если это ломает остальной UI-kit.

`app.config` → `ui.colors` и `--color-*` в `@theme` — про **семантические цвета**, не про шкалу `text-*`.

## 5. Эталон в коде

Актуальный паттерн: [`MainHero.vue`](../../../app/components/Main/MainHero/MainHero.vue):

- `heroUI.root`, `container`, `wrapper`, `header` — строки (merge);
- `title`, `description` — **функции** (полная замена типографики);
- `#top` — отступы и фон на собственном `<div class="pt-[51px] pb-[82px] …">`.

## Ссылки

- Тема: `.nuxt/ui/page-hero.ts` (генерируется `nuxt prepare`)
- Runtime: `node_modules/@nuxt/ui/dist/runtime/components/PageHero.vue`
- Nuxt UI design system: replace слота функцией — skill `nuxt-ui` → `references/guidelines/design-system.md` (§ Replace instead of merge)
- Приоритет токенов: `skills/frontend/design-system/references/nuxt-ui-token-priority.md`

---

## Решение

**Статус:** resolved  
**Итог:** для `UPageHero` различать «слот разметки» (`#top`) и «слот темы `:ui`»; padding текста править через `pageHero` / `heroUI.container`; типографику макета — через Sedona-токены и `title: () => …` / `description: () => …`; глобальные `--text-*` в `@theme` — только осознанно, с охватом всего приложения.
