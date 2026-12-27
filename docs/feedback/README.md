# Обратная связь и темы для обсуждения

Сюда пишете **заметки человека** (не backlog агента): что заметили в **`output/client`**, в локальном **`.cursor/`**, в расхождении с каноном **`.new-ai-rules`**.

Это не замена [planning/PLAN.md](../planning/PLAN.md): PLAN — очередь работ; **feedback** — вопросы, идеи, «надо решить», заметки после ревью.

## О чём писать

| Область                 | Примеры                                                                             |
| ----------------------- | ----------------------------------------------------------------------------------- |
| **Client**              | структура `app/`, docs, модули, nuxt.config, UX sandbox                             |
| **`.cursor/` в client** | правило мешает / не хватает, дубли с каноном, deploy manifest                       |
| **Канон**               | править `rules/` / `skills/` в корне `.new-ai-rules` или только локальный `.cursor` |
| **Агент**               | странное поведение, пробелы в доке, предложения по чеклистам                        |

Не класть: секреты, токены, полные дампы `.env`, персональные данные.

## Куда класть файл

Папка **[entries/](./entries/)** — одна тема = один файл:

```text
entries/YYYY-MM-DD-<короткий-slug>.md
```

Пример: `entries/2026-12-04-color-mode-config.md`

Шаблон: [TEMPLATE.md](./TEMPLATE.md).

## Статусы (внутри заметки)

| Статус       | Смысл                                   |
| ------------ | --------------------------------------- |
| `open`       | ждёт обсуждения                         |
| `discussing` | в работе / в чате                       |
| `resolved`   | решено (кратко **решение** внизу файла) |
| `wontfix`    | сознательно не делаем                   |

Закрытые можно оставить в `entries/` для истории или перенести в `entries/archive/` (по желанию).

## `.cursor` в этом репо

Rules/skills для Cursor лежат в **[`.cursor/`](../../.cursor/)** у корня client (деплой из канона). Манифест: [`.cursor/DEPLOY-MANIFEST.json`](../../.cursor/DEPLOY-MANIFEST.json).

Канон-источник (редактировать по политике команды): корень монорепо `.new-ai-rules` → `rules/`, `skills/`, `.cursor/`.

Сводка правил для client: [repo/canon-rules.md](../repo/canon-rules.md).

## Связь с другими доками

| Документ                                        | Когда                                        |
| ----------------------------------------------- | -------------------------------------------- |
| [planning/PLAN.md](../planning/PLAN.md)         | задача согласована и идёт в работу           |
| `docs/reports/` в **каноне** `.new-ai-rules`    | отчёт о **сделанной** работе по policy rules |
| [repo/architecture.md](../repo/architecture.md) | зафиксированная структура репо               |

Индекс документации: [../README.md](../README.md).

## Открытые темы

| Тема                                                       | Файл                                                                                                             |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Правила агента: документация                               | [entries/2026-12-04-agent-documentation-rules.md](./entries/2026-12-04-agent-documentation-rules.md)             |
| Design skills (Figma, anti-slop, Apple/Vercel)             | [entries/2026-12-04-agent-design-skills.md](./entries/2026-12-04-agent-design-skills.md)                         |
| Sprite, svgo, `@nuxt/image` (обзор)                        | [entries/2026-12-04-agent-sprites-nuxt-image.md](./entries/2026-12-04-agent-sprites-nuxt-image.md)               |
| Иконки: бенчмарк sprite vs svgo, rule/skill                | [entries/2026-12-06-agent-icons-sprite-vs-svgo.md](./entries/2026-12-06-agent-icons-sprite-vs-svgo.md)           |
| Растр: оптимизация, `@nuxt/image`, rule/skill              | [entries/2026-12-06-agent-raster-images.md](./entries/2026-12-06-agent-raster-images.md)                         |
| Шрифты: `@nuxt/fonts` vs `fonts.scss`                      | [entries/2026-12-06-agent-fonts.md](./entries/2026-12-06-agent-fonts.md)                                         |
| Документация `nuxt-svgo` (query, dts, SVGO)                | [entries/2026-12-06-docs-nuxt-svgo.md](./entries/2026-12-06-docs-nuxt-svgo.md)                                   |
| Sandbox: страницы-памятки по модулям                       | [entries/2026-12-06-sandbox-module-playground.md](./entries/2026-12-06-sandbox-module-playground.md)             |
| Ленивый `import()` и `<Lazy*>` (Nuxt)                      | [entries/2026-12-07-lazy-import-and-lazy-components.md](./entries/2026-12-07-lazy-import-and-lazy-components.md) |
| Проверить: Hermes, Shannon (пентест), OpenOutreach         | [entries/2026-12-07-review-agent-outreach-services.md](./entries/2026-12-07-review-agent-outreach-services.md)   |
| CSS/SCSS: локально vs глобально (1 vs 2+ мест)             | [entries/2026-12-08-agent-scss-css-scope.md](./entries/2026-12-08-agent-scss-css-scope.md)                       |
| Переполнение контента: QA и поведение UI                   | [entries/2026-12-08-agent-content-overflow-qa.md](./entries/2026-12-08-agent-content-overflow-qa.md)             |
| `_localScripts` vs `scripts/` (разовые vs проект)          | [entries/2026-12-08-local-scripts-folder-policy.md](./entries/2026-12-08-local-scripts-folder-policy.md)         |
| Токены: цвета btn/input отдельно от `--ds-c-text-*`        | [entries/2026-12-23-design-tokens-component-colors.md](./entries/2026-12-23-design-tokens-component-colors.md)   |
| Nuxt UI: rule/skill — выбор компонентов при вёрстке        | [entries/2026-12-24-agent-nuxt-ui-rules-skill.md](./entries/2026-12-24-agent-nuxt-ui-rules-skill.md)             |
| Nuxt UI: override темы, `:ui`, `nuxt-ui.css`, `text-sm`    | [entries/2026-12-24-nuxt-ui-theme-overrides.md](./entries/2026-12-24-nuxt-ui-theme-overrides.md)                 |
| Nuxt UI: `UPageHero`, `#top`, merge, `title: () => …`      | [entries/2026-12-26-nuxt-ui-page-hero-ui-slots.md](./entries/2026-12-26-nuxt-ui-page-hero-ui-slots.md)           |
| Статика: `generate`, IPX нет, локальная оптимизация растра | [entries/2026-12-27-static-generate-raster-ipx.md](./entries/2026-12-27-static-generate-raster-ipx.md)           |
