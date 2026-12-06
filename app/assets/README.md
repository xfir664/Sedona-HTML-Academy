# `app/assets/`

Исходники, которые **обрабатывает сборка** (в отличие от [`public/`](../../public/README.md)).

| Путь                            | Назначение                                   |
| ------------------------------- | -------------------------------------------- |
| [`styles/`](./styles/README.md) | Глобальные SCSS, токены, mixins              |
| [`icons/`](./icons/README.md)   | SVG → nuxt-svgo (`autoImportPath`)           |
| `sprite/`                       | SVG → @nuxtjs/svg-sprite (`svgSprite.input`) |
| `imgs/`                         | Картинки через import / `@nuxt/image`        |

Глобальные стили подключаются через `~/assets/styles/main.scss` в `nuxt.config.ts`.

Гайд: [docs/app/assets.md](../../docs/app/assets.md), стили: [docs/app/styles.md](../../docs/app/styles.md).
