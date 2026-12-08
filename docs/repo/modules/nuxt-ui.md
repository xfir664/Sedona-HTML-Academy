# `@nuxt/ui`

UI-библиотека поверх Reka UI + Tailwind для Nuxt 4. Кнопки, инпуты, модалки, навигация, формы.

Документация: [ui.nuxt.com](https://ui.nuxt.com/)

## Установка в этом репозитории (чеклист)

| Шаг                                           | Где                                                                                                                           | Статус                                          |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| Зависимости `@nuxt/ui` + `tailwindcss`        | `package.json`                                                                                                                | ✓                                               |
| Модуль в `modules` (желательно рано в списке) | `nuxt.config.ts`                                                                                                              | ✓                                               |
| CSS: Tailwind + стили UI                      | `app/assets/styles/main.scss` — `@use "tailwindcss"` и `@use "@nuxt/ui"` **после** токенов/mixins/fonts, **до** `global.scss` | ✓                                               |
| Корень приложения                             | `app/app.vue` → обёртка `<UApp>`                                                                                              | ✓                                               |
| Дефолты компонентов / палитра                 | `app/app.config.ts` → `defineAppConfig({ ui: { … } })`                                                                        | по мере надобности                              |
| Проверка                                      | `pnpm run build`                                                                                                              | ✓ (см. предупреждения lightningcss — не блокер) |

`@import "@nuxt/ui"` в CSS подключает Tailwind-плагин и тему; отдельный `tailwind.config` для базового сценария не обязателен.

**Не в `app.config`:** `svgo`, `@nuxt/image`, секреты — только `nuxt.config` / `runtimeConfig`.

## Config в проекте

```ts
// nuxt.config.ts — modules: ["@nuxt/ui", …]
// color-mode: модуль может идти отдельно (как сейчас) с dataValue: "theme" — см. docs/repo/color-mode.md
```

Тема UI и ваши SCSS-токены (`--ds-c-*`) — **разные слои**; визуально сводить при необходимости через `app.config` / тему Nuxt UI (см. [ui.nuxt.com](https://ui.nuxt.com/docs/getting-started/theme/design-system)).

## Примеры

```vue
<template>
	<UButton color="primary" @click="onSubmit"> Отправить </UButton>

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
