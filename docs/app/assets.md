# `app/assets/` — исходники сборки

Всё здесь проходит через Vite/Nuxt (import, hash, оптимизация). Статика «как есть» по URL — в [`public/`](../../public/README.md).

Конфиг путей: [`nuxt.config.ts`](../../nuxt.config.ts) (`svgo`, `svgSprite`, `fonts`, `css`).

## Дерево

```text
app/assets/
├── styles/          # глобальный SCSS → docs/app/styles.md
├── svg/             # nuxt-svgo: компоненты из SVG
├── icons/sprite/    # @nuxtjs/svg-sprite: один спрайт
└── imgs/            # растровые через import / NuxtImg
```

## `svg/` (nuxt-svgo)

- Файлы в `app/assets/svg/*.svg` авто-импортируются как Vue-компоненты.
- `nuxt.config`: `svgo.autoImportPath: "~/assets/svg"`.
- Использование: положить `icon-cart.svg`, в шаблоне `<IconCart />` (имя из файла).
- Для иконок из дизайн-системы UI предпочтительнее [`@nuxt/icon`](../../docs/repo/modules/nuxt-ui-and-icons.md) — не дублировать всё в svg без нужды.

## `icons/sprite/`

- Один SVG-sprite из папки `app/assets/icons/sprite/`.
- `svgSprite.input: "~/assets/icons/sprite"`.
- В шаблоне — по доке модуля (`<svg-icon name="…" />` или аналог из README пакета).
- Когда: много однотипных иконок, один HTTP-запрос; иначе svgo или Nuxt Icon.

## `imgs/`

- Импорт в SFC: `import cover from '~/assets/imgs/cover.jpg'` или `<NuxtImg src="/…" />` для файлов из `public/`.
- Оптимизация и responsive — [`@nuxt/image`](../repo/modules/nuxt-image.md).
- Крупные медиа по возможности не раздувать git — CDN + `image.domains` в config.

## Стили

Отдельный гайд: [**styles.md**](./styles.md) и детали в [`app/assets/styles/README.md`](../../app/assets/styles/README.md).

## Связанные модули

[modules/README.md](../repo/modules/README.md) — svgo, svg-sprite, image, fonts.