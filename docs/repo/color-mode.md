# Color mode — практика

Модуль **`@nuxtjs/color-mode`** (в проекте из-за `@nuxt/ui`). Хранит выбор темы, вешает разметку на `<html>`, синхронизируется с ОС.

Стратегия в связке с **SCSS-токенами** (`_dark.scss`) — [theme-strategy.md](./theme-strategy.md). Здесь — **как пользоваться API**.

## Два поля состояния

| Поле         | Значения                      | Смысл                                      |
| ------------ | ----------------------------- | ------------------------------------------ |
| `preference` | `light` \| `dark` \| `system` | Что выбрал пользователь (в `localStorage`) |
| `value`      | `light` \| `dark`             | Что применено на странице сейчас           |

При `system` модуль слушает `prefers-color-scheme` и выставляет `value`.

## Рекомендуемый config (связка с `_dark.scss`)

В `@nuxtjs/color-mode` **4.x** используйте `dataValue`, не `attribute`:

```ts
// nuxt.config.ts
colorMode: {
  preference: "system",
  fallback: "light",
  dataValue: "theme",       // → <html data-theme="dark">
  disableTransition: true,  // @nuxt/ui часто так же
},
```

Селектор в `_dark.scss`: `[data-theme="dark"] { --ds-c-page-bg: … }`.

Текущий черновик в config с `attribute` / `value` может **игнорироваться** модулем — при фиксации стратегии замените на блок выше.

## В коде

```vue
<script setup lang="ts">
const colorMode = useColorMode();

function setLight() {
	colorMode.preference = "light";
}
function setDark() {
	colorMode.preference = "dark";
}
function followSystem() {
	colorMode.preference = "system";
}
</script>
```

Модуль сам добавит класс `dark` / `light` на `<html>` (нужно **Nuxt UI** / Tailwind `dark:`) и при `dataValue` — атрибут `data-theme`.

## Nuxt UI

```vue
<UColorModeButton />
```

Компоненты UI читают color-mode. Кастомная вёрстка на `var(--ds-c-*)` меняется только если срабатывает `_dark.scss` (через `data-theme` или свой тоггл).

## Без color-mode (только токены)

```ts
document.documentElement.setAttribute("data-theme", "dark");
```

Достаточно для `_dark.scss`, если не нужны storage и интеграция UI.

## SSR / мигание

Модуль вставляет inline-скрипт в `<head>` до paint. Блок `@media (prefers-color-scheme: dark)` в `_dark.scss` — запасной вариант до гидрации; после выбора одного переключателя лучше не полагаться на оба механизма одновременно ([theme-strategy.md](./theme-strategy.md)).

## Документация

- [color-mode.nuxtjs.org](https://color-mode.nuxtjs.org/)
