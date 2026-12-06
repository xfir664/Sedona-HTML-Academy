# Sandbox: страницы-памятки по модулям (playground)

**Статус:** open  
**Дата:** 2026-12-06  
**Автор:** команда / feedback  
**Область:** client | docs | UX

## Контекст

В `nuxt.config` подключён большой набор модулей ([modules/README.md](../../repo/modules/README.md)): `@nuxt/ui`, `@nuxt/icon`, `nuxt-svgo`, `@nuxtjs/svg-sprite`, `@nuxt/image`, `@nuxt/fonts`, Swiper, Pinia, color-mode и dev-модули. Для обучения и верстки Sedona не хватает **живого каталога** в приложении — не только markdown в `docs/repo/modules/`.

## Наблюдение

- Доки описывают API, но не дают «увидеть всё сразу» (особенно `@nuxt/icon` / Iconify-коллекции).
- В feedback уже есть идея sandbox для бенчмарка sprite vs svgo ([2026-12-06-agent-icons-sprite-vs-svgo.md](./2026-12-06-agent-icons-sprite-vs-svgo.md)).
- Риск: playground в production — нужна политика (только dev, `routeRules`, отдельный layout, noindex).

## Вопрос / что обсудить

- Маршрут: `/sandbox`, `/dev/modules`, `/playground` — один индекс или плоский список?
- Доступ: только `import.meta.dev`, middleware, или отдельная ветка/стенд?
- `@nuxt/icon`: показывать **все** иконки коллекции (огромный DOM) или пагинация + поиск + подмножества (lucide, mdi, коллекции из `@nuxt/ui`)?
- Как синхронизировать список страниц с `modules: []` в config при добавлении модулей?

## Предложение

### Структура (шаблон проекта)

```text
app/pages/sandbox/
├── index.vue              # оглавление: ссылки на памятки
├── icons-nuxt-icon.vue    # каталог @nuxt/icon
├── icons-svgo.vue         # все SVG из app/assets/icons (Svgo*)
├── icons-sprite.vue       # демо svg-sprite из app/assets/sprite
├── image-nuxt-img.vue     # NuxtImg: форматы, sizes, lazy
├── fonts.vue              # PT Sans + сравнение с fonts.scss (если останется)
├── ui-nuxt-ui.vue         # выбранные примитивы @nuxt/ui
├── swiper.vue             # nuxt-swiper
└── …                      # по мере надобности
```

Layout: упрощённый (`definePageMeta({ layout: 'sandbox' })`), без SEO Sedona, `robots: noindex` где уместно.

### Страница `@nuxt/icon` (приоритет)

- Список **всех** доступных в проекте имён (источник: Iconify metadata / `nuxt-icon` server route / статический JSON при build — уточнить по доке `@nuxt/icon` и patch в `patches/`).
- UI: поиск по имени, копирование `name="…"` в буфер, сетка с `size`, тёмная/светлая подложка.
- Отдельная секция: иконки, которые реально используются в `@nuxt/ui` (ссылка на design system).
- Не грузить миллионы иконок на одной странице без виртуального скролла — зафиксировать лимит или коллекции по whitelist в config.

### Остальные модули (минимум MVP)

| Страница      | Что показать                                                             |
| ------------- | ------------------------------------------------------------------------ |
| svgo          | Каждый файл → компонент + snippet импорта `?component` для внешних путей |
| svg-sprite    | Имена из спрайта + живой пример `<svg-icon>`                             |
| `@nuxt/image` | Один растр, `format`, `sizes`, ошибка без `width`/`height`               |
| `@nuxt/fonts` | Токены типографики Sedona рядом с sample text                            |
| color-mode    | Переключатель + какие CSS-переменные меняются                            |
| device        | `useDevice()` readout                                                    |

### Документация

- Индекс в `docs/` → «Sandbox routes» со ссылками на `app/pages/sandbox/*`.
- В [modules/README.md](../../repo/modules/README.md) — колонка «Playground: `/sandbox/…`» после появления страниц.

### Для агента

- Skill или раздел в `nuxt-rules`: «новый модуль в config → при необходимости страница в `sandbox/`».
- Не дублировать playground в feedback после закрытия — перенести в `docs/app/sandbox.md`.

## Ссылки

- [docs/repo/modules/README.md](../../repo/modules/README.md)
- [patches/README.md](../../../patches/README.md) — `@nuxt/icon`
- PLAN: sandbox упоминается в [planning/PLAN.md](../../planning/PLAN.md)

---

## Решение (заполнить при закрытии)

**Статус:** _  
**Итог:** _
