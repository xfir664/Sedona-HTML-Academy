# Перенос imgs из public в assets (svgo / IPX)

## Цель

SVG с `?component` / `?url_encode` и растр для UI — из `public/imgs` в `app/assets/imgs`, чтобы работали `nuxt-svgo`, Vite import и IPX (`image.dir`).

## Сделано

- Файлы: `logo.svg`, `hero/*`, `advantages/*` → `app/assets/imgs/`.
- `devil-breage.jpg` переименован в `devil-bridge.jpg` при переносе.
- Импорты: `AppHeader`, `MainHero`, `advantages-items.ts` на `~/assets/imgs/...`.
- Hero фон: `useImage('/hero/index-background.jpg')` + `dir: 'assets/imgs'` в `config/image.shared.mjs`.
- `public/imgs/` оставлен пустым (только `.gitkeep`).

## Файлы

- `app/assets/imgs/**`
- `app/components/Layout/AppHeader/AppHeader.vue`
- `app/components/Main/MainHero/MainHero.vue`
- `app/components/Main/MainAdvantages/_constants/advantages-items.ts`
- `config/image.shared.mjs`

## Как проверить

1. `pnpm run dev` → главная: лого в шапке, hero (фон + welcome + divider), карточки с фото в advantages.
2. Network: `/_ipx/.../hero/index-background.jpg` — 200, не `IPX_FILE_NOT_FOUND`.
3. Нет ошибки `InvalidCharacterError` для logo.

## Документация

Каноническое описание ограничений IPX vs svgo: [assets.md](../../../app/assets.md#nuxtimage-ipx-и-nuxt-svgo-разные-папки).

## Осталось

- При необходимости удалить `public/imgs/.gitkeep`, если папка не нужна.
