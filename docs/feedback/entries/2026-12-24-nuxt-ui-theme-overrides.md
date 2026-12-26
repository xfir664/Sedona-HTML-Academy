# Nuxt UI: переопределение классов, темы и `nuxt-ui.css`

**Статус:** resolved  
**Дата:** 2026-12-24  
**Автор:** команда / feedback  
**Область:** client | docs

**См. также:** [2026-12-26-nuxt-ui-page-hero-ui-slots.md](./2026-12-26-nuxt-ui-page-hero-ui-slots.md) — `UPageHero`, слот `#top`, `pageHero.container`, `title: () => …`.

## Контекст

При вёрстке [`AppHeader`](../../../app/components/Layout/AppHeader/AppHeader.vue) на `UHeader` столкнулись с:

- конфликтом padding у встроенного `UContainer` (`px-4 sm:px-6 lg:px-8`) с макетом Sedona (`0` / `70px`, `max-width: 1200px`);
- путаницей между слотами `UHeader`, вложенным `UContainer` и `scoped` CSS;
- вопросом, где менять утилиты вроде `text-sm` — в [`app/assets/styles/nuxt-ui.css`](../../../app/assets/styles/nuxt-ui.css).

Ниже — рабочие способы, без «магических» API (`useUIConfig` и т.п. в `@nuxt/ui` нет).

## Приоритет переопределений (Nuxt UI)

От слабого к сильному:

1. Дефолты темы (`.nuxt/ui/<component>.ts`, импорт `@nuxt/ui`)
2. Глобально: [`app/app.config.ts`](../../../app/app.config.ts) → `ui.<component>`
3. Локально: проп `:ui` на компоненте, `class` на корне
4. Участок дерева: `<UTheme :ui="…">` (provide/inject, без лишнего DOM)
5. CSS по `data-slot` / `:deep()` — когда утилиты Tailwind всё равно перебивают merge

Имена слотов для любого компонента: **`.nuxt/ui/<имя>.ts`** (например `header.ts`, `container.ts`).

## 1. Проп `:ui` и `app.config.ts` (классы темы)

Объект `:ui` — ключи = **слоты темы**, значения = Tailwind-классы (или функция `() => '…'` для полной замены слота).

Пример шапки (слот `container` у **header**, не путать с компонентом `UContainer`):

```ts
// app.config.ts
export default defineAppConfig({
	ui: {
		header: {
			slots: {
				container: "mx-auto max-w-300 px-[70px] sm:px-[70px] lg:px-[70px] py-0",
			},
		},
	},
});
```

```vue
<UHeader :ui="{ container: '… lg:px-[70px] …' }" />
```

**Важно:** внутри `UHeader` уже есть `UContainer`. Классы слота `header.container` **добавляются** к тому же узлу, что и база `UContainer` (`px-4 sm:px-6 lg:px-8`). На брейкпоинте `lg` без `lg:px-[70px]` победит `lg:px-8`. Линтер может подсказать `max-w-300` вместо `max-w-[1200px]` (300 × шаг `--spacing` ≈ 1200px).

`app.config` → `ui.container` — **глобально для всех** `UContainer`; отдельного `ui.container` «только для header» нет.

## 2. `UTheme` — только ветка с шапкой

```vue
<UTheme
	:ui="{ container: { base: 'w-full max-w-300 mx-auto px-[70px] py-0' } }"
>
  <UHeader>…</UHeader>
</UTheme>
```

Меняет `base` у **всех** `UContainer` внутри обёртки (обычно один в header).

## 3. CSS в `nuxt-ui.css` (Tailwind + override Nuxt UI)

Файл подключён в [`nuxt.config.ts`](../../../nuxt.config.ts) **после** `main.scss`. Здесь:

- `@import "tailwindcss"` и `@import "@nuxt/ui"`;
- `@theme static { … }` — токены Tailwind / палитры для UI (`--color-basic-*` и т.д.);
- точечные override компонентов Nuxt UI, когда классов недостаточно:

```css
@layer utilities {
	header[data-slot="root"] > [data-slot="container"] {
		max-width: 75rem; /* или max-w-300 в классах */
		margin-inline: auto;
		padding-block: 0;
		padding-inline: 70px;
	}
}
```

Не путать с кастомной вёрсткой Sedona: блоки `My*`, BEM-секции — в **`main.scss`** / `<style scoped>` в `.vue` ([`main.scss`](../../../app/assets/styles/main.scss), комментарий про колокацию).

## 4. CSS в `AppHeader.vue` — только с `:deep()`

`[data-slot="container"]` рисуется **внутри** `UHeader`. В `scoped` без `:deep` правило не доходит до узла.

```scss
.app-header-shell :deep(> [data-slot="container"]) {
	padding-inline: 70px;
	padding-block: 0;
}
```

## Антипаттерны (header)

| Попытка                                                  | Почему нет                                                                                  |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Вложенный `<UContainer>` в `UHeader`                     | default-слот уходит в **центр**; `#title` / `#right` не у `UHeader` → слева снова «Nuxt UI» |
| `:style` на внешнем `UContainer`                         | не тот DOM-узел                                                                             |
| `.test > [data-slot="container"]` в `scoped` без `:deep` | нет совпадения селектора                                                                    |

Слоты `UHeader`: `#left` / `#title` (лого), default (центр, меню), `#right`, для мобилки — `#body`.

## 5. Глобальные утилиты и размеры текста в `@theme` (`nuxt-ui.css`)

Классы вроде `text-sm`, `p-4`, `max-w-300` в Tailwind v4 опираются на **CSS-переменные** в `@theme`.

Дефолт `text-sm` (из Tailwind):

```css
--text-sm: 0.875rem;
--text-sm--line-height: calc(1.25 / 0.875);
```

Переопределение в [`nuxt-ui.css`](../../../app/assets/styles/nuxt-ui.css):

```css
@theme static {
	/* Меняет text-sm ВЕЗДЕ в приложении, не только в одном компоненте */
	--text-sm: 0.875rem;
	--text-sm--line-height: 1.25rem;
}
```

Пример **только для палитры Nuxt UI** (уже в проекте): `--color-basic-500`, `--color-accent-300` → `color="basic"` / semantic colors в `app.config`.

| Задача                          | Где                                                                                              |
| ------------------------------- | ------------------------------------------------------------------------------------------------ |
| Цвета кнопок / UI-kit           | `@theme` → `--color-*`, `app.config` → `ui.colors`                                               |
| Размер `text-sm` по всему сайту | `@theme` → `--text-sm`, `--text-sm--line-height`                                                 |
| Размер текста в одном блоке     | класс на элементе или `:ui` у компонента Nuxt UI                                                 |
| Отступы Sedona `--ds-*`         | [`_tokens.scss`](../../../app/assets/styles/_tokens.scss), не дублировать с `@theme` без причины |

**Не** ставить в `@theme` тестовые значения вроде `--text-sm: 32px` на dev — сломает всю типографику.

Шкала ширины: `max-w-300` = `calc(var(--spacing) * 300)` ≈ **1200px** при стандартном `--spacing`; число **300 — не пиксели**.

## 6. Сводка: padding контейнера в `UHeader`

| Способ                                             | Область                                 |
| -------------------------------------------------- | --------------------------------------- |
| `ui.header.slots.container` / `:ui` на `UHeader`   | все или один `UHeader`; нужны `lg:px-…` |
| `UTheme` + `container.base`                        | контейнеры внутри обёртки               |
| `nuxt-ui.css` → `header … [data-slot="container"]` | только шапка, без `deep`                |
| `AppHeader.vue` + `:deep()`                        | колокация со шапкой                     |
| `ui.container` в `app.config`                      | **все** `UContainer`                    |

Держать **один** основной способ, не дублировать CSS и `app.config`.

## Ссылки

- Тема header: [`.nuxt/ui/header.ts`](../../../.nuxt/ui/header.ts) (генерируется при dev/build)
- Тема container: [`.nuxt/ui/container.ts`](../../../.nuxt/ui/container.ts)
- Skill: [`.cursor/skills/nuxt-ui/SKILL.md`](../../../.cursor/skills/nuxt-ui/SKILL.md) → `design-system.md` (`ui` prop, `UTheme`)
- Связанный feedback: [2026-12-24-agent-nuxt-ui-rules-skill.md](./2026-12-24-agent-nuxt-ui-rules-skill.md)
- SCSS scope: [2026-12-08-agent-scss-css-scope.md](./2026-12-08-agent-scss-css-scope.md)

---

## Решение

**Статус:** resolved  
**Итог:** зафиксирована шпаргалка по override Nuxt UI (config, `:ui`, `UTheme`, `nuxt-ui.css`, `:deep`, `@theme` для `text-sm`). Тестовое `--text-sm: 32px` из `nuxt-ui.css` убрано — пример только в этом документе.
