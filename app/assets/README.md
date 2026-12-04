# `app/assets/`

Исходники, которые **обрабатывает сборка** (в отличие от [`public/`](../../public/README.md)).

| Путь | Назначение |
|------|------------|
| [`styles/`](./styles/README.md) | Глобальные SCSS, токены, mixins |
| `svg/` | Иконки для nuxt-svgo (`autoImportPath`) |
| `icons/sprite/` | SVG-спрайт (`@nuxtjs/svg-sprite`) |
| `imgs/` | Картинки через import / `@nuxt/image` |

Глобальные стили подключаются через `~/assets/styles/main.scss` в `nuxt.config.ts`.

Гайд: [docs/app/assets.md](../../docs/app/assets.md), стили: [docs/app/styles.md](../../docs/app/styles.md).