# `@nuxt/ui`

UI-библиотека поверх Reka UI + Tailwind для Nuxt 4. Кнопки, инпуты, модалки, навигация, формы.

Документация: [ui.nuxt.com](https://ui.nuxt.com/)

## Config в проекте

```ts
// nuxt.config.ts — модуль в modules: ["@nuxt/ui", …]
// color-mode часто идёт вместе с UI (см. docs/repo/color-mode.md)
```

Тема UI и ваши SCSS-токены (`--c-*`) — **разные слои**; визуально сводить при необходимости через `app.config` / `ui` key в nuxt.config (см. официальную доку темизации).

## Примеры

```vue
<template>
  <UButton color="primary" @click="onSubmit">
    Отправить
  </UButton>

  <UInput v-model="email" type="email" placeholder="Email" />

  <UCard>
    <template #header>Заголовок</template>
    Контент карточки
  </UCard>

  <UColorModeButton />
</template>
```

Формы: предпочитать компоненты UI + Zod-схемы (skill `forms-validation` в rules-репо).

## Соглашения проекта

- Кастомные блоки витрины — SCSS modules / `_config.scss`, не дублировать всё в Tailwind utility-зоопарке.
- Семантика HTML — [`html-semantics.mdc`](../../../../../rules/frontend/html-semantics/html-semantics.mdc).
- Компоненты UI-kit по имени `My*` → `app/components/UI/…` ([components-structure](../../app/components-structure.md)).