# Статика (`nuxt generate`): растр, IPX и локальная оптимизация

**Статус:** open  
**Дата:** 2026-12-27  
**Автор:** команда / feedback  
**Область:** client | docs | deploy

## Контекст

Проект: **`ssr: false`** (SPA). Растр в `MainHero` (`useImage`), `MainAdvantages` (`<NuxtImg>`), пути `/imgs/...` из `public/imgs/`. Дубликаты исходников также в `app/assets/imgs/`. Конфиг: [`config/image.shared.mjs`](../../../config/image.shared.mjs) (`quality: 80`, `format: webp`, `densities: [1, 2]`).

Проверено после `pnpm generate` и `pnpm build` + `pnpm preview` (декабрь 2026).

## Наблюдение

| Сценарий                             | Артефакт                                   | IPX `/_ipx/*`                                   | Растр в output                                                            |
| ------------------------------------ | ------------------------------------------ | ----------------------------------------------- | ------------------------------------------------------------------------- |
| `nuxt generate`                      | только `.output/public`, **без** `server/` | **нет** на статическом хостинге                 | JPG из `public/imgs/` копируются **байт-в-байт**, папки `_ipx/` нет       |
| `nuxt build` + Nitro (`node-server`) | `.output/server/` + `public/`              | **200** на preview, WebP/resize на лету (sharp) | в `public/imgs/` по-прежнему **исходники**; оптимизация только по запросу |

Пример сжатия на preview (build): hero WebP ~122 KB vs исходник ~493 KB; advantages с `q_80` и resize — сильно меньше оригинала.

В логе build: _sharp binaries … win32-x64_ — на проде лучше собирать под **ту же ОС/архитектуру**, что сервер (часто linux-x64 в CI).

См. также отчёт [imgs-to-assets-svgo](../../../reports/2026-12-27/imgs-to-assets-svgo/REPORT.md) (канон `app/assets/imgs` + `image.dir`) vs текущее дублирование с `public/imgs/`.

## Вопрос / что обсудить

- **Если деплой — чистая статика** (GitHub Pages, S3, CDN без Node): нужна **явная стратегия** — локальная оптимизация до коммита/генерации (`_localScripts/optimize-images.js` или аналог), выкладка готовых файлов в `public/`, и/или отказ от `useImage`/`NuxtImg` в проде на статике (иначе 404 на `/_ipx`).
- **Если деплой — Nitro** (`pnpm build`, `node server/index.mjs` или serverless preset): IPX справляется в рантайме; зафиксировать в docs/deploy, что это **не** `generate`-only хостинг.
- Убрать **дубль** `public/imgs` ↔ `app/assets/imgs` и согласовать один канон с [`docs/app/assets.md`](../../app/assets.md) и [`nuxt-image.md`](../../repo/modules/nuxt-image.md).
- Нужен ли **пререндер IPX-вариантов** при generate (если такой режим вообще целевой для Sedona) или достаточно двух веток: static + pre-optimize vs server + IPX?

## Предложение (черновик)

1. В `docs/repo/` или deploy-гайде — таблица «хостинг → `generate`/`build` → картинки» (краткая выжимка из этой заметки).
2. Для статики: скрипт/CI шаг «оптимизировать `public/imgs`» перед `generate`; проверка веса в PR.
3. Для Nitro: CI `pnpm build` на linux; smoke `curl -I /_ipx/...` после `preview` в pipeline.

## Ссылки

- [`docs/repo/modules/nuxt-image.md`](../../repo/modules/nuxt-image.md)
- [`docs/app/assets.md`](../../app/assets.md#nuxtimage-ipx-и-nuxt-svgo-разные-папки)
- [`entries/2026-12-06-agent-raster-images.md`](./2026-12-06-agent-raster-images.md)
- Компоненты: `app/components/Main/MainHero/MainHero.vue`, `MainAdvantages/`

---

## Решение (заполнить при закрытии)

**Статус:** —  
**Итог:** —
