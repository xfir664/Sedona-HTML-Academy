# SVG-спрайт (`@nuxtjs/svg-sprite`)

| Папка  | Назначение                                      |
| ------ | ----------------------------------------------- |
| `svg/` | Исходные `.svg` для спрайта (`svgSprite.input`) |
| `gen/` | Сгенерированные спрайты (не править руками)     |

Конфиг: `nuxt.config.ts` → `svgSprite`.

Dev-витрина: `/_icons`. Не отключайте её через `iconsPath: false` — в dev ломается импорт `#svg-sprite-icons` (`useSprite.dev`). На проде витрину режем `routeRules` в `$production`.

Не кладите в `svg/` файлы без разметки SVG (`.gitkeep`, `.md`) — модуль прогоняет **все** ключи в `input` через SVGO.
