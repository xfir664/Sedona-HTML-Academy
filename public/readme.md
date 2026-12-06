# `public/`

Статические файлы, отдаваемые **как есть** по корню сайта.

| Путь в репо          | URL                                             |
| -------------------- | ----------------------------------------------- |
| `public/favicon.ico` | `/favicon.ico`                                  |
| `public/robots.txt`  | `/robots.txt`                                   |
| `public/fonts/…`     | `/fonts/…` (см. `app/assets/styles/fonts.scss`) |

## Не класть сюда

- Исходники с обработкой → [`app/assets/`](../app/assets) (import, hash в build).
- SVG для компонентов → `app/assets/icons/` + nuxt-svgo (см. `nuxt.config`, `app/assets/icons/README.md`).
- Спрайт иконок → `app/assets/sprite/svg/` (модуль svg-sprite).

## Правила

- Без секретов и приватных дампов.
- Крупные медиа по возможности через CDN / `@nuxt/image`, не раздувать git.
