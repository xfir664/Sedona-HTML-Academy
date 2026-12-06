# Иконки: бенчмарк sprite vs nuxt-svgo, rule/skill для агента

**Статус:** open  
**Дата:** 2026-12-06  
**Автор:** команда / feedback  
**Область:** canon-rules | client | docs | agent

## Контекст

В `nuxt.config.ts` (актуально):

- `@nuxtjs/svg-sprite` → `~/assets/sprite/svg` (вывод в `gen/`)
- `nuxt-svgo` → `~/assets/icons` (спрайт вынесен в соседнюю папку)

Сейчас header всё ещё тянет SVG из `public/img/icons/` через `<img>`. Перед фиксацией rule/skill для агента нужно **измерить**, что выгоднее по размеру и памяти для типичного набора Sedona.

## Наблюдение

- Спрайт: один HTTP-запрос / один inline-блок, много `<use>` — меньше дублирования разметки, но общий chunk спрайта в бандле.
- Svgo: отдельный Vue-компонент на файл — tree-shaking неиспользуемых, но при **многих** иконках растёт JS и число компонентов в бандле.
- `public/` + `<img>`: без SVGO на этапе сборки (для учебного макета ок, не канон для новых иконок).

Старая заметка с общей матрицей: [2026-12-04-agent-sprites-nuxt-image.md](./2026-12-04-agent-sprites-nuxt-image.md).

## Вопрос / что обсудить

- Порог: сколько уникальных иконок на странице → спрайт vs svgo?
- Нужен ли гибрид (спрайт для nav/actions, svgo для логотипа)?
- Какой артефакт канона: **rule** `nuxt-assets.mdc` + **skill** `sedona-icons` или расширение `nuxt-rules`?

## План бенчмарка (сделать до `resolved`)

**Набор:** 8–12 типичных иконок header/footer (search, heart, social, menu close) — одни и те же SVG-файлы.

**Сценарии (две ветки или два sandbox-компонента):**

1. **Sprite** — все в `sprite/`, страница с 40–60 вхождениями `<SvgIcon>` / аналог модуля.
2. **Svgo** — те же файлы в корне `icons/*.svg`, страница с тем же числом авто-компонентов.

**Метрики:**

| Метрика                        | Как снять                                                                        |
| ------------------------------ | -------------------------------------------------------------------------------- |
| Размер JS (client)             | `pnpm build` + отчёт `nuxt build --analyze` или вкладка Network «JS» на preview  |
| Transfer / документ            | DevTools Network, hard reload, сравнить HTML + первый спрайт vs чанки иконок     |
| Память (heap)                  | Chrome Performance/Memory: snapshot после отрисовки страницы, 3 прогона, медиана |
| Lighthouse «Total byte weight» | Опционально, один прогон desktop                                                 |

**Записать в этот файл** таблицу результатов и дату прогона.

## Алгоритм для агента (черновик, уточнить после бенчмарка)

```
1. Экспорт из Figma → SVG.
2. Если иконка повторяется на 2+ экранах И одноцветная / простая → sprite/{name}.svg.
3. Если логотип, иллюстрация, многоцветный или 1–2 раза на сайте → icons/{name}.svg (svgo).
4. Не дублировать тот же asset в public/img/icons без явной причины (статичный учебный клон — исключение до рефактора).
5. Декоративная иконка в кнопке → aria-label на control, не alt на SVG.
6. После добавления в sprite — проверить в dev, что имя совпадает с файлом (kebab-case).
```

После бенчмарка: вставить шаг «если на маршруте > N уникальных sprite-иконок — …».

## Предложение (артефакты канона)

1. **Rule** `.cursor/rules/frontend/nuxt-assets/nuxt-assets.mdc` — алгоритм + запрет новых иконок в `public/` (кроме og/favicon).
2. **Skill** `.cursor/skills/frontend/sedona-icons/SKILL.md` — Figma export → путь → проверка a11y + ссылка на бенчмарк.
3. Обновить [docs/app/assets.md](../../app/assets.md), [app/assets/icons/README.md](../../../app/assets/icons/README.md).

## Ссылки

- Конфиг: `nuxt.config.ts`
- Модули: [nuxt-ui-and-icons.md](../../repo/modules/nuxt-ui-and-icons.md)
- Header (временно public): `app/components/Layout/AppHeader/AppHeader.vue`

---

## Решение (заполнить при закрытии)

**Статус:** _  
**Итог:** _

### Результаты бенчмарка

| Сценарий | JS (gzip) | Heap (MB) | Примечание |
| -------- | --------- | --------- | ---------- |
| Sprite   | _         | _         |            |
| Svgo     | _         | _         |            |
