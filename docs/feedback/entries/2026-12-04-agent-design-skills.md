# Правила и skills для дизайна UI (анти‑«нейрослоп», Figma, веб)

**Статус:** open  
**Дата:** 2026-12-04  
**Автор:** команда / feedback  
**Область:** canon-rules | client | .cursor-local

## Контекст

Вёрстка Sedona идёт **строго по макету Figma**; отдельно обсуждали skills для агентов (Apple HIG, Vercel guidelines), чтобы UI не выглядел как типичный generated default (Inter, фиолетовые CTA, glassmorphism, лишние card-grid).

## Наблюдение

- В проекте уже есть токены и типографика из Figma: `app/assets/styles/_tokens.scss`, `docs/design-tokens-sedona.md`, классы `.sedona-*` в `_typography.scss`.
- В каноне client: `ui-ux-design`, `design-system`, `html-semantics`, `browser-qa`.
- Figma MCP (официальный plugin) подключён в Cursor — чтение/запись макета.
- Apple-skills ориентированы на **нативный Apple UI**, не на учебный статичный макет Sedona — их лучше использовать для **ревью**, не для подмены макета.

## Вопрос / что обсудить

- Какие **внешние** skills ставить в Cursor глобально (`npx skills add …`) vs какие оформить **локальным** skill `sedona-design`?
- Нужно ли rule «при вёрстке всегда: Figma node URL + get_design_context / tokens»?
- Тёмная тема: макет только light — зафиксировать запрет dark-токенов в вёрстке Sedona?

## Предложение

### Локально уже есть (деплой из `.cursor/`)

| Skill / rule                                                               | Назначение                                  |
| -------------------------------------------------------------------------- | ------------------------------------------- |
| [ui-ux-design](../../../.cursor/skills/frontend/ui-ux-design/SKILL.md)     | Контраст, отступы, радиусы, состояния, a11y |
| [design-system](../../../.cursor/skills/frontend/design-system/SKILL.md)   | Токены `--ds-c-*`, `_config.scss`, dark     |
| [html-semantics](../../../.cursor/skills/frontend/html-semantics/SKILL.md) | Landmarks, заголовки, списки                |
| [browser-qa](../../../.cursor/skills/frontend/browser-qa/SKILL.md)         | Сверка UI после правок                      |
| [design-tokens-sedona.md](../../design-tokens-sedona.md)                   | Таблица Figma ↔ CSS                         |

### Внешние skills (установка через CLI, опционально)

| Пакет                      | Ссылка                                                                                                                                            | Когда подключать                             |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Apple HIG (модульный)      | [raintree-technology/apple-hig-skills](https://github.com/raintree-technology/hig-doctor) — `npx skills add raintree-technology/apple-hig-skills` | Ревью UX/a11y, иерархия, паттерны            |
| Apple Design reviewer      | [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) — `npx skills add dickwu/apple-design-skill`                            | Аудит «template / AI look», craft            |
| Web design guidelines      | [vercel-labs/agent-skills — web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines)            | Чеклист веб-UI (уже упомянут в ui-ux-design) |
| Доп. Apple (Swift-focused) | [rshankras/claude-code-apple-skills](https://github.com/rshankras/claude-code-apple-skills/)                                                      | Типографика, UX writing — справочно          |

### Figma MCP (Cursor plugin)

- Док: [Figma MCP — remote server](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/)
- Чтение: `get_design_context`, `get_variable_defs`, `get_screenshot`
- Запись (осторожно): `use_figma`, `create_session` — только с edit-доступом и явным ТЗ

### Черновик rule для агента (Sedona)

1. **Источник правды** — макет Figma (fileKey + `node-id`), не «придуманный» UI kit.
2. **Цвета/шрифты** — только `var(--…)` из `_tokens.scss` / `.sedona-*`, не хардкод и не Tailwind palette по умолчанию.
3. **Запрещённые клише** без запроса: градиентные hero, glass/blur карточки, системный Inter, лишние тени, 3+ разных accent color.
4. Перед сдачей блока — **browser-qa** или скрин vs Figma.
5. Внешние Apple/Vercel skills — **review tier**, не override макета Academy.

### Предлагаемый новый skill (к созданию)

` .cursor/skills/frontend/sedona-figma-layout/SKILL.md` — workflow: ссылка → metadata → design_context → код в Nuxt + ссылка на `design-tokens-sedona.md`.

## Ссылки

- [theme-strategy.md](../../repo/theme-strategy.md)
- [assets.md](../../app/assets.md)
- Feedback sticky footer: `entries/2026-12-04-*` (см. соседние записи)

---

## Решение (заполнить при закрытии)

**Статус:** _  
**Итог:** _
