# Nuxt UI: rule/skill — когда и какие компоненты использовать

**Статус:** open  
**Дата:** 2026-12-24  
**Автор:** команда / feedback  
**Область:** canon-rules | .cursor-local | client | agent

## Контекст

Вёрстка главной Sedona на `@nuxt/ui` ([`MainHero`](../../../app/components/Main/MainHero/MainHero.vue) — `UPageHero`; блоки subscribe, advantages, формы — частично `UCard` / `UForm` / нативный `<section>`).

В `.cursor/skills/nuxt-ui/` уже есть обзорный skill и references (landing, forms, component-selection), но при задачах агент:

- не всегда выбирает `UPageSection`, `UPageCTA`, `UPageGrid` и прочие Page-компоненты;
- смешивает «без стилей / только семантика» с «marketing layout» из скилла;
- не зафиксировано, **когда** предпочитать Nuxt UI обёртку вместо `<section>` + BEM под макет Academy.

Обсуждение после реализации [`GlobalSubscribeSection`](../../../app/components/global/SubscribeSection/SubscribeSection.vue) и переноса формы в родительский SFC.

## Наблюдение

- Skill [`nuxt-ui`](../../../.cursor/skills/nuxt-ui/SKILL.md) ориентирован на типовые landing/dashboard сценарии; Sedona — учебный макет с нестандартной сеткой (5 причин, subscribe с фоном, catalog).
- В [`component-selection.md`](../../../.cursor/skills/nuxt-ui/references/guidelines/component-selection.md): marketing section → `UPageSection`, CTA → `UPageCTA`; для app UI — не подменять ими произвольные секции.
- Отдельного **workspace rule** с `globs: "**/*.vue"` и чеклистом «сначала посмотри routing table skilla / MCP `get-component`» нет — skill не подтягивается автоматически на каждую вёрстку.
- MCP Nuxt UI (`https://ui.nuxt.com/mcp`) в проекте может быть не подключён; агент чаще импровизирует по памяти, чем по metadata компонентов.

## Вопрос / что обсудить

- Нужен ли **rule** (например `frontend/nuxt-ui/nuxt-ui.mdc`) с `alwaysApply` или `globs` на `app/**/*.vue`: обязательный выбор из матрицы Page/Form/Navigation до «голого» HTML?
- Или **skill** `sedona-nuxt-ui` / расширение `nuxt-rules`: матрица «блок макета Sedona → компонент Nuxt UI» (hero, 5 reasons, comfort promo, hotel search, subscribe, footer)?
- Как совместить с [**html-semantics**](../../../.cursor/rules/frontend/html-semantics/html-semantics.mdc) и [**vue-component**](../../../.cursor/rules/frontend/vue-component/vue-component.mdc) (BEM-корень, `scoped` SCSS): `UPageSection` как корень секции или только обёртка контента внутри `section.subscribe-*`?
- Фазы вёрстки: этап 1 «каркас + Nuxt UI defaults» vs этап 2 «токены DS + ui prop» — прописать в rule явно?
- Подключать ли MCP Nuxt UI в [`.cursor/mcp.json`](../../../.cursor/mcp.json) по умолчанию для этого репо?

## Предложение (черновик)

1. **Rule** `nuxt-ui-usage.mdc` (requestable или globs `app/components/**`):
   - перед новой секцией: `nuxt-ui` skill → routing table (landing / forms);
   - для публичных страниц: предпочитать `UPageHero` / `UPageSection` / `UPageCTA` где структура макета совпадает; иначе — семантический `<section>` + BEM + точечно `UCard` / `UForm`;
   - формы: только `UForm` + `UFormField`; запрет сырых `<input>` без поля (кроме исключений в skill).
2. **Skill-дополнение** `references/sedona-blocks.md` в `nuxt-ui` или в `skills/nuxt-rules`: таблица node Figma / блок проекта → рекомендуемый компонент.
3. В [**docs/app/components-structure.md**](../../app/components-structure.md) одна строка: UI kit страницы — `@nuxt/ui`, кастомные `My*` — когда появятся.

## Ссылки

- Skill: [`.cursor/skills/nuxt-ui/SKILL.md`](../../../.cursor/skills/nuxt-ui/SKILL.md)
- Layout: [`.cursor/skills/nuxt-ui/references/layouts/landing.md`](../../../.cursor/skills/nuxt-ui/references/layouts/landing.md)
- Выбор компонентов: [`.cursor/skills/nuxt-ui/references/guidelines/component-selection.md`](../../../.cursor/skills/nuxt-ui/references/guidelines/component-selection.md)
- Отчёт вёрстки: [`docs/reports/2026-12-24/main-page-nuxtui-blocks/REPORT.md`](../../reports/2026-12-24/main-page-nuxtui-blocks/REPORT.md)
- Канон (при деплое): `rules/frontend/…`, `skills/frontend/nuxt-rules/…`

---

## Решение (заполнить при закрытии)

**Статус:**  
**Итог:**
