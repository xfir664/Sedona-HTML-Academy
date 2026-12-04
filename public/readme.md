# `public/`

Статические файлы, отдаваемые **как есть** по корню сайта.

| Путь в репо | URL |
|-------------|-----|
| `public/favicon.ico` | `/favicon.ico` |
| `public/robots.txt` | `/robots.txt` |
| `public/fonts/…` | `/fonts/…` (см. `app/assets/styles/fonts.scss`) |

## Не класть сюда

- Исходники с обработкой → [`app/assets/`](../app/assets) (import, hash в build).
- SVG для компонентов → `app/assets/svg` + nuxt-svgo (см. `nuxt.config`).
- Спрайт иконок → `app/assets/icons/sprite` (svg-sprite module).

## Правила

- Без секретов и приватных дампов.
- Крупные медиа по возможности через CDN / `@nuxt/image`, не раздувать git.