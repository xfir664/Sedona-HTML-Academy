# План дальнейших работ (`output/client`)

Черновик backlog. Пункты не закрыты, пока нет отметки **готово** в отчёте или в этом файле.

---

## 1. Graphify

**Цель:** понять, нужен ли проекту и что это в нашем контексте.

**Проверено (2026-12):** не опечатка и **не npm-модуль Nuxt**. Это **open-source CLI + skill для coding agents** ([Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify), PyPI-пакет **`graphifyy`**, команда `graphify`).

- Локально парсит исходники (tree-sitter / AST), строит **граф зависимостей**: imports, calls, inheritance, references.
- Агент **не обязан** читать файлы целиком подряд: skill/hooks направляют к `graphify query`, `graphify path`, `graphify explain` (ответы с `file:line`).
- После скана: `graphify-out/` (`graph.json`, `GRAPH_REPORT.md`, `graph.html`). В `claude-bughunter` в `.gitignore` уже есть `graphify-out/`.
- Установка для агентов: `uv tool install graphifyy`, затем `graphify install --platform cursor` (или `claude`); в репо — `graphify install --project`.
- Канон skill: `skills/agent/graphify/` (зеркало `.cursor/skills/agent/graphify/`). Upstream rule: `.cursor/rules/graphify.mdc` после `graphify install --project` в корне rules-репо.

- [x] Найти источник (skill/CLI, не Nuxt npm).
- [x] CLI (`uv tool install graphifyy`), `graphify install --platform cursor --project`, skill в каноне.
- [x] Первый индекс клиента: `graphify extract . --code-only` в `output/client` → `graphify-out/` (в `.gitignore`).
- [ ] Команда: зафиксировать в README клиента / onboarding (кто ставит `uv` + graphify).
- [x] Решение: **ставим** для sandbox-клиента; для чистых docs/rules-задач skill не обязателен.

**готово:** да (кроме человеческой доки в README клиента).

---

## 2. Структура папок в `client`

**Цель:** зафиксировать целевое дерево `app/` и соседей (как в прод-шаблоне, не как у `nuxi init`).

**Сейчас (факт):**

```text
app/
  assets/
  components/   # catalog|news|…, global/, Layout/, State/, UI/ (позже)
                # блок: CatalogFilter/CatalogFilter.vue + _components|_composables|… по необходимости
  composables/  # useName/useName.ts при 2+
  scripts/      # kebab-name/kebab-name.ts при 2+
  layouts/
  pages/
  stores/       # kebab-name/kebab-name.ts, use…Store при 2+
server/           # Nitro; server/scripts как app/scripts
public/
configs/          # фрагменты nuxt.config
projectScripts/   # pnpm scripts
_localScripts/    # локально, не в git
_mockData/
tests/
```

Док: [**сводка имён**](../app/colocation-naming.md), [`components-structure.md`](../app/components-structure.md), [`scripts-structure.md`](../app/scripts-structure.md), [`composables-and-stores-structure.md`](../app/composables-and-stores-structure.md). Эталон блока: `app/components/example/`.

- [x] Договорённость: роут-папка → блоки → `_…` colocation (см. doc).
- [x] Договорённость: kebab-case — functions/stores; `useName` — composables; colocation `_…` в блоке = как в `app/scripts|composables|stores`.
- [ ] Свериться с `nuxt-template` / каноном `skills/nuxt-rules` (components colocation, `pathPrefix`, ignore `_components`).
- [ ] Именование: типы `app/types/`, `server/`, middleware, plugins; импорты `~/scripts/…`.
- [ ] Согласовать с ESLint/Stylelint (лимиты строк, hook `*.hook.ts`).
- [ ] Обновить `nuxt.config` (components, imports, svg/svgo, image); **css** — сделано; **colorMode** — черновик, выбор стратегии в [theme-strategy.md](../repo/theme-strategy.md).
- [ ] Убрать или переименовать заглушки (`example/`, пустые README).

**готово:** —

---

## 3. Документация под новую структуру

**Цель:** один вход для разработчика и агента внутри `output/client`.

- [x] `README.md` — проект, ссылки на docs, pnpm.
- [x] `docs/app/components-structure.md` — дерево компонентов + `_…` папки.
- [x] `docs/app/scripts-structure.md` — pure functions.
- [x] `docs/app/composables-and-stores-structure.md` — composables (`useName`) и stores (kebab-case).
- [x] `docs/repo/architecture.md` — корень: `_localScripts`, `_mockData`, `configs`, `projectScripts`, `logs`, README в `.vscode`, `graphify-out`, `patches`, `public`, `tests`, `server`.
- [x] Styles: `app/assets/styles/` из `nuxt-template` + `css: main.scss`, `public/fonts`, README.
- [x] Дерево `docs/`: [README.md](../README.md), `planning/`, `repo/`, `app/`.
- [x] [theme-strategy.md](../repo/theme-strategy.md) — токены vs `@nuxtjs/color-mode` (решение отложено).
- [ ] Assets: остальное — icon vs sprite vs svgo (`app/assets/README.md` частично).
- [x] Модули: [modules/README.md](../repo/modules/README.md) + мини-гайды (UI, image, skeleton, …).
- [x] Server, assets, styles, color-mode, canon-rules — см. `docs/repo/` и `docs/app/`.
- [x] [feedback/](../feedback/README.md) — обратная связь по client и `.cursor/`.

**готово:** частично (assets icon/sprite детали по мере роста проекта)

---

## 4. Правила и skills под новую структуру

**Цель:** канон в `.new-ai-rules` не расходится с реальным `output/client`.

- [ ] Пройти `e:\domain\templates\.new-ai-rules\skills\nuxt-rules` и `output/nuxt-template` — что устарело после client.
- [ ] Обновить или добавить отчёт: `docs/reports/YYYY-MM-DD/client-structure/REPORT.md` в **корне** `.new-ai-rules` (если меняли канон).
- [x] Зафиксировать в rules: структура Nuxt (`nuxt-paths.md`), независимость стеков (`stack-independence.md`), colocation composables/scripts.
- [ ] Остальное в rules: лимиты ESLint/Stylelint в каноне, модули (icon, fonts, image, pinia, …).
- [ ] При необходимости `pnpm run deploy:agent cursor` — только после согласования с владельцем репо.

**готово:** —

---

## Порядок (рекомендация)

1. Graphify (быстрый research, чтобы не строить структуру вслепую).
2. Структура папок.
3. Доку в client.
4. Синк rules/skills.

---

## Связанные файлы

| Файл | Назначение |
|------|------------|
| `nuxt.config.ts` | modules, components, assets |
| `eslint.config.mjs` / `stylelint.config.mjs` | лимиты |
| `package.json` | зависимости и скрипты |
| `../nuxt-modules-catalog/MODULES.md` | справочник модулей |