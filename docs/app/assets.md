# `app/assets/` — исходники сборки

Всё здесь проходит через Vite/Nuxt (import, hash, оптимизация). Статика «как есть» по URL — в [`public/`](../../public/README.md).

Конфиг путей: [`nuxt.config.ts`](../../nuxt.config.ts) (`svgo`, `svgSprite`, `fonts`, `css`).

## `@nuxt/image` (IPX) и `nuxt-svgo`: разные папки

Два модуля **не** обрабатывают одни и те же пути. Путать `public/` и `app/assets/` ломает выдачу в браузере.

| Инструмент              | Откуда читает исходник                                                                                                                                  | Что **не** работает                                                                                                                                                                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`@nuxt/image` / IPX** | По умолчанию `public/`; в Sedona также `image.dir: 'assets/imgs'` → `app/assets/imgs/` (см. [`config/image.shared.mjs`](../../config/image.shared.mjs)) | **Import** растра из `app/assets` в `useImage()` / `<NuxtImg :src="imported" />`: Vite даёт URL `/_nuxt/assets/...`, IPX ищет файл как `_nuxt/assets/...` на диске → **`404 IPX_FILE_NOT_FOUND`**. Строка `~/assets/...` в `src` тоже не резолвится.             |
| **`nuxt-svgo`**         | Файлы на диске под `app/assets/` (import с `?component`, `?url_encode`, …; авто-путь `autoImportPath`)                                                  | Любой путь из **`public/`** (URL вида `/imgs/logo.svg`): это статика без Vite-модуля. `import … from "/imgs/logo.svg?component"` даёт **строку**, не компонент → ошибка `InvalidCharacterError` в `createElement`. Плагин явно не обрабатывает `virtual:public`. |

**Практика в проекте:**

- **SVG как компонент / data URI в CSS** — только `~/assets/…/*.svg?component` (или `?url_encode`), файлы в `app/assets/icons/` или `app/assets/imgs/`.
- **Растр через IPX** (`useImage`, `<NuxtImg>`) — логический путь **относительно** `image.dir`, например `img('/hero/index-background.jpg')` при `dir: 'assets/imgs'`, **либо** `src="/…"` для копии в `public/`.
- **Растр без IPX** — `import photo from '~/assets/imgs/….jpg'` и `:src="photo"` на обычном `<img>` (hash от Vite).
- В **`public/`** — favicon, robots, шрифты, редкая статика по прямому URL; не класть SVG с `?component` и не дублировать hero/logo, если они уже в `app/assets/imgs/`.

Подробнее: [`nuxt-image.md`](../repo/modules/nuxt-image.md), [`nuxt-ui-and-icons.md`](../repo/modules/nuxt-ui-and-icons.md) § nuxt-svgo, отчёт [`2026-12-27/imgs-to-assets-svgo`](../reports/2026-12-27/imgs-to-assets-svgo/REPORT.md).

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

- **SVGO / SVG:** `~/assets/imgs/….svg?component` или `?url_encode` (не `public/`).
- **Растр + IPX:** `useImage('/подпапка/file.jpg')` / `<NuxtImg src="/…" />` при настроенном `image.dir` (см. таблицу выше); альтернатива — только `public/`.
- **Растр без IPX:** `import cover from '~/assets/imgs/cover.jpg'` → `:src="cover"` на `<img>`.
- Оптимизация и responsive — [`@nuxt/image`](../repo/modules/nuxt-image.md).
- Крупные медиа по возможности не раздувать git — CDN + `image.domains` в config.

## Стили

Отдельный гайд: [**styles.md**](./styles.md) и детали в [`app/assets/styles/README.md`](../../app/assets/styles/README.md).

## Связанные модули

[modules/README.md](../repo/modules/README.md) — svgo, svg-sprite, image, fonts.
