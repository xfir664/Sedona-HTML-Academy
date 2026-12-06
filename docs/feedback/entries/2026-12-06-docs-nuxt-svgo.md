# Документация: `nuxt-svgo` (пути, query, SVGO, TypeScript)

**Статус:** open  
**Дата:** 2026-12-06  
**Автор:** команда / feedback  
**Область:** client | docs | agent

## Контекст

В проекте подключён `nuxt-svgo` (`svgo.autoImportPath: "~/assets/icons"`). В `AppHeader` используются и авто-компоненты (`<SvgoSearch />`), и явный импорт лого из `imgs/` с `?component`. Сейчас кратко описано в [nuxt-ui-and-icons.md](../../repo/modules/nuxt-ui-and-icons.md) и [assets.md](../../app/assets.md) — **нет** отдельного гайда с import query, `dts`, дефолтами SVGO.

При разборе в IDE: `Cannot find module '…svg?component'` без `svgo.dts: true` + `nuxt prepare`.

## Наблюдение

- **Два способа** подключить SVG как компонент:
  1. Файл в `app/assets/icons/` → `<Svgo{Name} />` (префикс `componentPrefix`, по умолчанию `svgo`).
  2. Любой путь под `assets/` → `import X from '…/file.svg?component'` → `<X />`.
- **Не-иконки** (логотип, иллюстрация) по соглашению Sedona — `imgs/` + `?component` или осознанный перенос в `icons/`.
- Дефолтный **SVGO** модуля (если не задан `svgoConfig`): `preset-default`, `removeDimensions`, `prefixIds` (хеш от пути).
- Модуль по умолчанию **`dts: false`** — типы для `*.svg?…` не попадают в TS без явного включения.

## Вопрос / что обсудить

- Отдельный файл `docs/repo/modules/nuxt-svgo.md` или расширить только `nuxt-ui-and-icons.md`?
- Включать ли в шаблоне проекта `svgo: { dts: true }` по умолчанию?
- Документировать `defaultImport: componentext` vs явный `?component` для новичков?

## Предложение (содержание доки)

### 1. Конфиг (фрагмент)

| Опция                 | Смысл                                   |
| --------------------- | --------------------------------------- |
| `autoImportPath`      | Папка для авто `<Svgo* />`              |
| `componentPrefix`     | Префикс имён (дефолт `svgo`)            |
| `svgo` / `svgoConfig` | Вкл. оптимизацию и список плагинов      |
| `dts`                 | Генерация `.nuxt/types/nuxt-svgo.d.ts`  |
| `explicitImportsOnly` | SVG вне `autoImportPath` только с query |

### 2. Import query (таблица для доки)

| Query            | Результат                                                          | SVGO |
| ---------------- | ------------------------------------------------------------------ | ---- |
| `?component`     | Vue-компонент (оптимизированный SVG)                               | да   |
| `?componentext`  | Компонент через обёртку `NuxtIcon` (дефолт `defaultImport` модуля) | да   |
| `?skipsvgo`      | Компонент без SVGO                                                 | нет  |
| `?raw`           | `string` — исходный файл                                           | нет  |
| `?raw_optimized` | `string` после SVGO                                                | да   |
| `?url_encode`    | data URI string                                                    | да   |

Примеры:

```ts
import Logo from "~/assets/imgs/logo.svg?component";
import markup from "~/assets/icons/heart.svg?raw";
```

### 3. Соглашение Sedona (связь с feedback по иконкам)

- UI-иконки → `app/assets/icons/` + `<Svgo… />`.
- Логотип / сложный SVG → `app/assets/imgs/` (или `icons/`) + `?component` или авто-имя после переноса.
- Спрайт — отдельно `@nuxtjs/svg-sprite`, не путать с svgo.

### 4. Чеклист для агента / PR

- Новый SVG: выбран путь (icons vs imgs vs sprite).
- При `?component` в SFC — `dts: true` или локальные декларации.
- После смены `nuxt.config` svgo — `pnpm exec nuxt prepare`.

### Артефакты

1. **`docs/repo/modules/nuxt-svgo.md`** (или раздел в существующем гайде) + строка в [modules/README.md](../../repo/modules/README.md).
2. Ссылка из [app/assets/icons/README.md](../../../app/assets/icons/README.md).
3. Опционально: rule/skill `sedona-assets` — выжимка таблицы query (см. [2026-12-06-agent-icons-sprite-vs-svgo.md](./2026-12-06-agent-icons-sprite-vs-svgo.md)).

## Ссылки

- `nuxt.config.ts` → `svgo`
- `app/components/Layout/AppHeader/AppHeader.vue` — `?component` + `<SvgoSearch />`
- [2026-12-04-agent-sprites-nuxt-image.md](./2026-12-04-agent-sprites-nuxt-image.md)

---

## Решение (заполнить при закрытии)

**Статус:** _  
**Итог:** _
