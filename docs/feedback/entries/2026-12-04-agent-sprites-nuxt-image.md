# Правила и skills: SVG-спрайт, svgo, `@nuxt/image`

**Статус:** open  
**Дата:** 2026-12-04  
**Автор:** команда / feedback  
**Область:** canon-rules | client | docs

## Контекст

В `nuxt.config.ts` подключены `@nuxt/image`, `nuxt-svgo`, `@nuxtjs/svg-sprite`, `@nuxt/icon`. Сейчас в `AppHeader` часть иконок лежит как файлы в `public/img/icons/` через `<img>` — для учебного макета это ок, но канон модулей предлагает другой путь.

## Наблюдение

- Доки модулей уже есть: [nuxt-image.md](../../repo/modules/nuxt-image.md), [nuxt-ui-and-icons.md](../../repo/modules/nuxt-ui-and-icons.md), индекс [modules/README.md](../../repo/modules/README.md).
- Спрайт: `svgSprite.input: "~/assets/sprite/svg"`.
- svgo: `autoImportPath: "~/assets/icons"` → Vue-компоненты из SVG (`search.svg`, `heart.svg` и т.д.).
- Растр: гайд рекомендует `<NuxtImg>` с `alt`, `sizes`, lazy.

Агенту не хватает **одного** rule/skill «какой ассет куда».

## Вопрос / что обсудить

- Обязательно ли переводить все иконки Sedona в sprite vs svgo vs оставить `public/img` для учебных PNG/SVG?
- Rule уровня project: «растр только NuxtImg» — исключения (favicon, og)?
- Нужен ли skill `sedona-assets` или расширить `nuxt-rules` reference?

## Предложение

### Матрица выбора (для rule / skill)

| Тип                                   | Инструмент           | Путь / API                                             | Когда                          |
| ------------------------------------- | -------------------- | ------------------------------------------------------ | ------------------------------ |
| Иконка UI (много повторов, один цвет) | `@nuxtjs/svg-sprite` | `app/assets/sprite/svg/*.svg` → `<SvgIcon name="…" />` | Меню, соцсети, декор из макета |
| Логотип / сложный SVG как компонент   | `nuxt-svgo`          | `app/assets/icons/*.svg`                               | Автоимпорт компонента          |
| Иконка из каталога (dev/admin)        | `@nuxt/icon`         | `Icon name="mdi:…"`                                    | Не Sedona-макет / sandbox      |
| Фото, hero, контентные JPG/PNG/WebP   | `@nuxt/image`        | `<NuxtImg src="/…" width height alt loading="lazy" />` | Каталог, промо, subscribe bg   |
| Мелкий SVG один раз, статика          | `public/`            | `<img>` или sprite после рефактора                     | Временно до переноса в sprite  |

### Config (уже в проекте)

```ts
// nuxt.config.ts (фрагмент)
svgSprite: { input: "~/assets/sprite/svg", output: "~/assets/sprite/gen" },
svgo: { autoImportPath: "~/assets/icons" },
modules: ["@nuxt/image", "nuxt-svgo", "@nuxtjs/svg-sprite", "@nuxt/icon"],
```

### Правила для агента

1. **Новые иконки из Figma** — повторяющиеся UI → `app/assets/sprite/svg/`; одиночные марки → `app/assets/icons/` (svgo). Имя файла = kebab-case (не дублировать в `public/img/icons/` без причины).
2. **Растровые экспорты Figma** — `public/img/…` или `app/assets/imgs/` + **`<NuxtImg>`** с явными `width`/`height`/`alt`.
3. **Внешние URL** — `image.domains` / remote patterns в `nuxt.config` (см. [nuxt-image.md](../../repo/modules/nuxt-image.md)).
4. **a11y** — `alt=""` только для декора; смысловые иконки — `aria-label` на кнопке/ссылке.
5. После добавления SVG в sprite — `pnpm dev` пересоберёт спрайт; не коммитить сгенерённый мусор вне политики проекта.

### Skills / docs to wire

| Ресурс                   | Ссылка                                                                                              |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| Модуль image             | [docs/repo/modules/nuxt-image.md](../../repo/modules/nuxt-image.md)                                 |
| Sprite + svgo + Icon     | [docs/repo/modules/nuxt-ui-and-icons.md](../../repo/modules/nuxt-ui-and-icons.md)                   |
| Пути assets              | [docs/app/assets.md](../../app/assets.md)                                                           |
| Nuxt rules (архитектура) | [.cursor/skills/frontend/nuxt-rules/SKILL.md](../../../.cursor/skills/frontend/nuxt-rules/SKILL.md) |

### Предлагаемые артефакты канона

1. **Rule** `.cursor/rules/frontend/nuxt-assets/nuxt-assets.mdc` — матрица выше + запрет «везде `<img src="/img">` для контентных фото».
2. **Skill** `.cursor/skills/frontend/sedona-assets/SKILL.md` — Figma `download_assets` → положить в sprite или `NuxtImg`, чеклист.
3. Обновить [canon-rules.md](../../repo/canon-rules.md) ссылкой на rule после согласования.

## Ссылки

- Текущий header (img icons): `app/components/Layout/AppHeader/AppHeader.vue`
- Figma asset workflow: plugin skill figma-design-to-code (Cursor Figma plugin)

---

## Решение (заполнить при закрытии)

**Статус:** _  
**Итог:** _
