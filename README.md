# Данный проект в рамках обучения без использования инструментов от HTML-Academy!

# Личный проект «Седона»

- Студент: [Alexey Krivoy](https://up.htmlacademy.ru/htmlcss/38/user/2298933).
- Наставник: [Анна Лисененкова](https://htmlacademy.ru/profile/ankhena).

---

## Быстрый старт

```bash
pnpm install
pnpm dev          # dev-сервер (порт — nuxt.config / NUXT_DEV_PORT)
pnpm build
pnpm preview
```

Проверки:

```bash
pnpm lint:check
pnpm stylelint:check
pnpm format:check
```

Скрипты репозитория — [`projectScripts/`](projectScripts/README.md). Личные разовые — [`_localScripts/`](_localScripts/README.md) (в git только README).

---

## Документация

Полный индекс: [**docs/README.md**](docs/README.md)

### Планирование и обратная связь

| Маршрут | Содержание |
|---------|------------|
| [docs/planning/PLAN.md](docs/planning/PLAN.md) | Backlog, статус задач |
| [docs/feedback/README.md](docs/feedback/README.md) | Заметки и обсуждение: client, [`.cursor/`](.cursor/README.md), канон |
| [docs/feedback/TEMPLATE.md](docs/feedback/TEMPLATE.md) | Шаблон → `docs/feedback/entries/` |

### Репозиторий и Nitro

| Маршрут | Содержание |
|---------|------------|
| [docs/repo/architecture.md](docs/repo/architecture.md) | Корень: `configs`, `_mockData`, tooling |
| [docs/repo/server.md](docs/repo/server.md) | `server/`, BFF, ошибки |
| [docs/repo/modules/README.md](docs/repo/modules/README.md) | Nuxt-модули (@nuxt/ui, image, skeleton, …) |
| [docs/repo/canon-rules.md](docs/repo/canon-rules.md) | Правила frontend / Nitro из `rules/` |
| [docs/repo/theme-strategy.md](docs/repo/theme-strategy.md) | Стратегия темы (токены vs color-mode) |
| [docs/repo/color-mode.md](docs/repo/color-mode.md) | Практика `useColorMode` |
| [docs/repo/README.md](docs/repo/README.md) | Обзор раздела |

### Приложение (`app/`)

| Маршрут | Содержание |
|---------|------------|
| [docs/app/colocation-naming.md](docs/app/colocation-naming.md) | Именование модулей |
| [docs/app/components-structure.md](docs/app/components-structure.md) | Компоненты и colocation |
| [docs/app/scripts-structure.md](docs/app/scripts-structure.md) | Pure functions |
| [docs/app/composables-and-stores-structure.md](docs/app/composables-and-stores-structure.md) | Composables и stores |
| [docs/app/assets.md](docs/app/assets.md) | `assets/`: svg, sprite, images |
| [docs/app/styles.md](docs/app/styles.md) | SCSS, токены, stylelint |
| [docs/app/README.md](docs/app/README.md) | Обзор раздела |

Код-эталон: `app/components/example/`. Карта SCSS-файлов: [app/assets/styles/README.md](app/assets/styles/README.md).

---

## Структура репозитория

```text
client/
├── app/              # UI, pages, composables, scripts, stores, assets
├── server/           # Nitro (BFF)
├── .cursor/          # rules/skills (деплой)
├── docs/             # planning/ · feedback/ · repo/ · app/
├── configs/          # фрагменты nuxt.config
├── projectScripts/   # pnpm-скрипты
├── _localScripts/ · _mockData/ · tests/
└── nuxt.config.ts
```

Детали по каждой папке — [docs/repo/architecture.md](docs/repo/architecture.md).

---

## Канон rules

Сводка для client: [docs/repo/canon-rules.md](docs/repo/canon-rules.md). Пути Nuxt: `rules/clean-code/references/nuxt-paths.md`. Nest для витрины не обязателен.

---

## Внешние ссылки

- [Nuxt docs](https://nuxt.com/docs)
- Каталог модулей: `output/nuxt-modules-catalog/MODULES.md`

---

<a href="https://htmlacademy.ru/intensive/htmlcss"><img align="left" width="50" height="50" alt="HTML Academy" src="https://up.htmlacademy.ru/static/img/intensive/htmlcss/logo-for-github-2.png"></a>

Репозиторий создан для обучения на профессиональном онлайн‑курсе «[HTML и CSS. Профессиональная вёрстка сайтов](https://htmlacademy.ru/intensive/htmlcss)» от [HTML Academy](https://htmlacademy.ru).