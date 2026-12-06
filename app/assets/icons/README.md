# `app/assets/icons/`

SVG для **nuxt-svgo**: файлы `*.svg` в этой папке авто-импортируются как Vue-компоненты (префикс по умолчанию `svgo`).

Конфиг: `svgo.autoImportPath: "~/assets/icons"` в `nuxt.config.ts`.

Спрайт (отдельная папка): `app/assets/sprite/` → `@nuxtjs/svg-sprite`, `svgSprite.input: "~/assets/sprite"`.

Выбор sprite vs svgo: [docs/feedback/entries/2026-12-06-agent-icons-sprite-vs-svgo.md](../../../docs/feedback/entries/2026-12-06-agent-icons-sprite-vs-svgo.md).
