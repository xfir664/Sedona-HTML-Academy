# `app/assets/` — исходники сборки

Всё здесь проходит через Vite/Nuxt (import, hash, оптимизация). Статика «как есть» по URL — в [`public/`](../../public/README.md).

Конфиг путей: [`nuxt.config.ts`](../../nuxt.config.ts) (`svgo`, `svgSprite`, `fonts`, `css`).

## Дерево

```text
app/assets/
├── styles/          # глобальный SCSS → docs/app/styles.md
├── icons/           # nuxt-svgo: компоненты из *.svg
├── sprite/
│   ├── svg/         # @nuxtjs/svg-sprite: исходники
│   └── gen/         # сгенерированный спрайт (авто)
└── imgs/            # растровые через import / NuxtImg
```

Подробнее про иконки: [app/assets/icons/README.md](../../app/assets/icons/README.md).

## `icons/` (nuxt-svgo)

- Файлы в `app/assets/icons/*.svg` авто-импортируются как Vue-компоненты (префикс по умолчанию `svgo`).
- `nuxt.config`: `svgo.autoImportPath: "~/assets/icons"`.
- Логотип / одиночные SVG-марки; для плотного набора UI-иконок см. `sprite/`.

## `sprite/` (@nuxtjs/svg-sprite)

- Исходники в `app/assets/sprite/svg/`; сборка в `app/assets/sprite/gen/`.
- `svgSprite.input: "~/assets/sprite/svg"`, `output: "~/assets/sprite/gen"`.
- Когда: много однотипных UI-иконок на страницах.

Бенчмарк и выбор sprite vs svgo для агента: [feedback/entries/2026-12-06-agent-icons-sprite-vs-svgo.md](../feedback/entries/2026-12-06-agent-icons-sprite-vs-svgo.md).

Для иконок UI-кита предпочтительнее [`@nuxt/icon`](../../docs/repo/modules/nuxt-ui-and-icons.md) — не дублировать всё в assets без нужды.

## `imgs/`

- Импорт в SFC: `import cover from '~/assets/imgs/cover.jpg'` или `<NuxtImg src="/…" />` для файлов из `public/`.
- Оптимизация и responsive — [`@nuxt/image`](../repo/modules/nuxt-image.md).
- Крупные медиа по возможности не раздувать git — CDN + `image.domains` в config.

## Стили

Отдельный гайд: [**styles.md**](./styles.md) и детали в [`app/assets/styles/README.md`](../../app/assets/styles/README.md).

## Связанные модули

[modules/README.md](../repo/modules/README.md) — svgo, svg-sprite, image, fonts.
