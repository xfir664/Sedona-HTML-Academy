# Стили (SCSS + токены)

Глобальные стили: **`app/assets/styles/`**. Точка входа — `main.scss`, подключена в `nuxt.config` → `css: ["~/assets/styles/main.scss"]`.

Полная карта файлов: [`app/assets/styles/README.md`](../../app/assets/styles/README.md). Канон: `rules/frontend/scss-styling/scss-styling.mdc` в `.new-ai-rules`.

## Слои

| Слой        | Файлы                                                                | Назначение                                              |
| ----------- | -------------------------------------------------------------------- | ------------------------------------------------------- |
| Токены      | `_tokens.scss`                                                       | CSS variables на `:root` (`--ds-c-*`, `--ds-spacing-*`) |
| Тёмная тема | `_dark.scss`                                                         | `[data-theme="dark"]`, запасной `prefers-color-scheme`  |
| Медиа       | `var.scss`                                                           | SCSS `$breakpoint-*` (в `@media` нельзя `var()`)        |
| Миксины     | `mixins/`                                                            | font, interactive, responsive, typography               |
| Глобаль     | `global.scss`, `common.scss`, `_typography.scss`, `_animations.scss` | body, utilities, типографика                            |

Компонентные стили **не** в `main.scss` — только `<style scoped lang="scss">` + соседний `_config.scss` (варианты через map).

## В компоненте

```scss
<style scoped lang="scss">
@use "@/assets/styles/var.scss" as *;
@use "@/assets/styles/mixins" as *;

.card {
  color: var(--ds-c-text);
  padding: var(--ds-spacing-md);

  @media (min-width: $breakpoint-tablet) {
    padding: var(--ds-spacing-lg);
  }
}
</style>
```

Цвета и отступы — **только** `var(--…)` из `_tokens.scss`, не хардкод.

## Тема (светлая / тёмная)

Стратегия переключения **не зафиксирована**:

- [theme-strategy.md](../repo/theme-strategy.md) — выбор: токены vs color-mode
- [color-mode.md](../repo/color-mode.md) — практика `useColorMode` и `data-theme`

## Проверки

```bash
pnpm stylelint:check   # app/**/*.{vue,scss,css}
```

Модуль `@nuxtjs/stylelint-module` в dev (`lintOnStart: false` в config).
