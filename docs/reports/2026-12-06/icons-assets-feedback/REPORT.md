# Иконки: пути в config и feedback для агента

## Цель

Зафиксировать пути SVG в проекте (`icons/` + `sprite/`), feedback на rule/skill (иконки, растр, шрифты) и план бенчмарка sprite vs svgo.

## Сделано

- `nuxt.config.ts`: `svgo.autoImportPath` → `~/assets/icons`; `svgSprite.input` → `~/assets/sprite`.
- README в `app/assets/icons/`, обновлены `docs/app/assets.md`, `app/assets/README.md`, индекс `docs/feedback/README.md`.
- Новые записи feedback: иконки (бенчмарк + алгоритм), растр, шрифты.

## Файлы

- `nuxt.config.ts`
- `app/assets/icons/README.md`
- `docs/feedback/entries/2026-12-06-agent-*.md` (3 файла)
- правки в `2026-12-04-agent-sprites-nuxt-image.md`

## Проверка

- `pnpm dev` — без ошибок резолва `icons/` и `sprite/`.
- Перед rule: выполнить план бенчмарка в `2026-12-06-agent-icons-sprite-vs-svgo.md`.

## Осталось

- Прогнать бенчмарк sprite vs svgo, заполнить таблицу в feedback.
- Создать rule/skill после согласования.
- Перенести иконки header из `public/img/icons/` в `sprite/` или `icons/` (отдельная задача).
