# Шрифты: `@nuxt/fonts` vs `fonts.scss` / `public/fonts`

**Статус:** open  
**Дата:** 2026-12-06  
**Автор:** команда / feedback  
**Область:** canon-rules | client | docs | agent

## Контекст

Макет Sedona: **PT Sans** 400/700 — подключён через `@nuxt/fonts` (Bunny) в `nuxt.config.ts`. Параллельно в репо остаётся legacy-цепочка **Anime Ace** в [`app/assets/styles/fonts.scss`](../../../app/assets/styles/fonts.scss) и файлы в `public/fonts/`.

## Наблюдение

- Два источника шрифтов → риск лишних запросов, дубли `@font-face`, путаница для агента («какой шрифт для body?»).
- `@nuxt/fonts`: `processCSSVariables: true` — стыкуется с CSS-переменными; провайдер `bunny` — без self-host в git.
- Локальные woff2 в `public/fonts/` — полный контроль и офлайн, но объём репо и ручное обновление начертаний.

Для Sedona канон body уже задан в `global.scss` / токенах под PT Sans.

## Вопрос / что обсудить

- Удалять ли Anime Ace из учебного client или оставить как пример `font-face` mixin?
- Единственный путь для **новых** шрифтов: только `@nuxt/fonts`?
- Self-host (лицензия, подмножества кириллицы) — когда Bunny недостаточно?

## Алгоритм для агента (черновик)

```
1. Новый шрифт из макета (Google/Bunny и т.д.) → fonts.families в nuxt.config.ts, не новый @font-face без согласования.
2. Обновить типографику: _tokens.scss / global.scss font-family, не размазывать по компонентам.
3. Если лицензия требует self-host → public/fonts/{Name}/ + fonts.scss по шаблону в комментариях fonts.scss; отключить дубль с CDN.
4. Не подключать шрифт через <link> в app.head в обход @nuxt/fonts без причины.
5. font-display: swap (или политика проекта) — один раз в одном месте.
```

## План проверки (до rule)

- DevTools Network: число запросов шрифтов на главной (только PT Sans).
- Lighthouse «Ensure text remains visible» / CLS при загрузке.
- Если убираем Anime Ace — grep по `font-base`, `Anime Ace`, убедиться что sandbox не ломается.

## Предложение (артефакты канона)

1. Подраздел в **rule/skill** `nuxt-assets` или отдельный `sedona-typography` со ссылкой на [nuxt-ui-and-icons.md](../../repo/modules/nuxt-ui-and-icons.md).
2. Явное правило агента: «body Sedona = PT Sans через @nuxt/fonts; не добавлять второй body-font без feedback».

## Ссылки

- `nuxt.config.ts` → `fonts`
- [app/assets/styles/fonts.scss](../../../app/assets/styles/fonts.scss)
- [docs/design-tokens-sedona.md](../../design-tokens-sedona.md)

---

## Решение (заполнить при закрытии)

**Статус:** _  
**Итог:** _
