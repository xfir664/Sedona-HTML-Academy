# Ленивый импорт (`import()`) и `<Lazy*>` в Nuxt

**Статус:** resolved  
**Дата:** 2026-12-07  
**Автор:** команда / feedback (чат с агентом)  
**Область:** client | docs

## Контекст

При разборе фронтенда всплыли **динамический импорт** `import('./fileName.ts')` и **ленивые компоненты** Nuxt (`<LazyMyComponent />`). Нужна короткая памятка в feedback, чтобы не путать с «lazy» у данных (`useLazyFetch` и т.п.).

## Наблюдение

- Статический `import { x } from './a.ts'` попадает в граф модулей сразу — код участвует в **стартовом** бандле (или в чанке страницы при file-based routing).
- Динамический `await import('./a.ts')` выполняется **в рантайме**; Vite/Nuxt выносит модуль в **отдельный JS-чанк** и подгружает по сети при первом вызове.
- В Nuxt для компонентов тот же приём обёрнут в префикс **`Lazy`** в шаблоне — без ручного `import()` в каждом месте.

## Памятка: когда нужен ленивый импорт кода

| Имеет смысл                                         | Не обязательно                                                            |
| --------------------------------------------------- | ------------------------------------------------------------------------- |
| Тяжёлая библиотека (редактор, карты, графики)       | Маленькие утилиты на каждой странице                                      |
| Фича **редко** нужна (админка, тяжёлая модалка)     | Код, без которого первый экран не работает                                |
| Условная ветка: `if (needX) await import('./x.ts')` | Уже отдельная **страница** в `app/pages/` (Nuxt и так режет по маршрутам) |

**Компромисс:** старт легче (меньше скачать и распарсить), но при **первом** открытии фичи — задержка и отдельный запрос чанка (нужен skeleton/loading, обработка ошибки загрузки).

**Не путать:** `useLazyFetch` / `lazy: true` у `useFetch` — это **отложенная загрузка данных**, не разделение JS-бандла.

## Памятка: `import('./fileName.ts')`

```ts
// Синхронно в графе сборки, сверху файла
import { formatDate } from "@/utils/formatDate.ts";

// Асинхронно, отдельный чанк
const { heavyFn } = await import("@/services/heavyReport.ts");
heavyFn();
```

- Путь должен быть **разрешимым на этапе сборки** (строковый литерал или ограниченный набор шаблонов).
- В **SSR**: тяжёлую клиент-only логику — после `import.meta.client` / `onMounted`, иначе расхождение сервер/клиент.

## Памятка: `<LazyMyComponent />` (Nuxt)

- Имя: обычный компонент `app/components/Feature/MyChart/MyChart.vue` → в шаблоне **`<LazyMyChart />`** (префикс `Lazy`, имя без пути — как у auto-import).
- Под капотом — code-split: разметка может прийти с SSR, **JS чанк** компонента грузится отдельно при первом появлении на странице.
- Тяжёлые виджеты не на первом экране — за `v-if`, **`<Lazy*>`**, опционально отложенная гидратация (`hydrate-on-visible`, `hydrate-on-idle` — см. skill).

Эквивалент вручную (Vue):

```vue
<script setup lang="ts">
const MyHeavy = defineAsyncComponent(
	() => import("~/components/Feature/MyHeavy/MyHeavy.vue")
);
</script>
```

В Nuxt чаще достаточно `<LazyMyHeavy />` без boilerplate.

## Вопрос / что обсудить (на будущее)

- Нужна ли отдельная sandbox-страница с примером чанка в Network (рядом с [sandbox-module-playground](./2026-12-06-sandbox-module-playground.md))?
- Зафиксировать в `docs/repo/` один абзац со ссылкой на эту заметку?

## Ссылки

- Skill: `.cursor/skills/frontend/nuxt-rules/references/rendering-strategies.md` (§ Lazy, hydration)
- Skill: `.cursor/skills/frontend/nuxt-rules/references/components.md` (§ Lazy components)
- Rule: `.cursor/rules/frontend/vue-component/vue-component.mdc` (SSR, lazy, hydration)
- Отдельная тема Nuxt UI / Tailwind entry: настройка `nuxt-ui.css` — не про lazy, но из того же периода обучения

---

## Решение (заполнить при закрытии)

**Статус:** resolved  
**Итог:** В feedback зафиксирована шпаргалка: `import()` — ленивая загрузка **модуля/кода** для облегчения старта тяжёлых и редких фич; `<Lazy*>` — Nuxt-обёртка над тем же для компонентов из `app/components/`. Для данных — `useLazyFetch`, не dynamic import.
