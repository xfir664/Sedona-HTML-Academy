# Стратегия темы (светлая / тёмная)

В проекте **пока не зафиксирован** один способ переключения темы. Допустимы два подхода (или осознанный гибрид). Выбор — за командой / пользователем репозитория; ниже — как они устроены и что включать в config.

Стили: [`app/assets/styles/`](../../app/assets/styles/README.md) (`_tokens.scss`, `_dark.scss`). Модуль: `@nuxtjs/color-mode` (часто тянется вместе с `@nuxt/ui`).

---

## Вариант A — токены в SCSS (CSS Custom Properties)

**Идея:** цвета и отступы — в `_tokens.scss`; тёмная схема — переопределение **семантических** переменных в `_dark.scss` (`--ds-c-page-bg`, `--ds-c-text`, …). В компонентах: `var(--ds-c-*)`, не хардкод.

**Переключение:**

- Вручную: `document.documentElement.setAttribute('data-theme', 'dark' | 'light')` (селектор `[data-theme="dark"]` в `_dark.scss`).
- Или свой composable (в template это часто `useTheme()`).
- Запасной путь без атрибута: блок `@media (prefers-color-scheme: dark)` на `:root:not([data-theme])` в `_dark.scss` (только ОС, без сохранения выбора в storage).

**SCSS-переменные** (`var.scss`, `$breakpoint-*`) — **не** про свет/тёмную тему; только брейкпоинты в `@media`.

**Если выбираете только A:**

- Можно **не** использовать `@nuxtjs/color-mode` для своих layout/компонентов (модуль в `package.json` может остаться из‑за Nuxt UI — тогда UI и кастомная вёрстка живут раздельно).
- Тоггл в UI пишет `data-theme`, не обязан вызывать `useColorMode()`.

---

## Вариант B — `@nuxtjs/color-mode`

**Идея:** модуль хранит выбор (`light` / `dark` / `system`), пишет в `localStorage`, вешает на `<html>` класс **`dark`** / **`light`** и при настройке — data-атрибут.

**API:** `const colorMode = useColorMode()` → `colorMode.preference`, `colorMode.value`.

**Связка с `_dark.scss`:** селектор `[data-theme="dark"]` срабатывает, если в `nuxt.config` задано:

```ts
colorMode: {
  preference: "system",
  fallback: "light",
  dataValue: "theme", // → data-theme="dark" | "light" на <html>
}
```

(Опция `dataValue` — ключ **без** префикса `data-`. Поля `attribute` / произвольный `value: { … }` в typings `@nuxtjs/color-mode` 4.x **нет** — не полагайтесь на них.)

**Nuxt UI** ориентируется на color-mode и класс `.dark` (Tailwind `dark:`). Свои токены `--ds-c-*` модуль **сам** не меняет — их по-прежнему задаёт `_dark.scss` или дублирование под `.dark`.

**Если выбираете только B для всего UI:**

- Настроить `dataValue: 'theme'` **или** дублировать токены в `_dark.scss` для `html.dark { … }`.
- Убрать или сузить `@media (prefers-color-scheme)` в `_dark.scss`, чтобы не спорить с явным `preference: 'light'` в storage.

---

## Гибрид (как сейчас в sandbox)

- Подключены и **`main.scss`** (токены + `_dark.scss`), и **`@nuxtjs/color-mode`** + **`@nuxt/ui`**.
- Пока config color-mode может быть **не синхронизирован** с `_dark.scss` — возможны расхождения: фон `body` от `--ds-c-page-bg`, кнопки UI от палитры Nuxt UI.

Это **нормально для этапа выбора**; перед продом стоит явно выбрать A, B или описанный ниже «связанный гибрид».

**Связанный гибрид (рекомендация, когда решите):**

1. Один переключатель в UI → только `useColorMode()` (или только `data-theme`, если отказались от модуля для кастома).
2. `dataValue: 'theme'` + `_dark.scss` на `[data-theme="dark"]`.
3. Документировать, что компоненты Nuxt UI и кастомные блоки могут временно иметь разную палитру, пока не сведёте токены.

---

## Что зафиксировать при решении

| Вопрос                         | A (токены)                     | B (color-mode)                      |
| ------------------------------ | ------------------------------ | ----------------------------------- |
| Источник правды для `--ds-c-*` | `_tokens` / `_dark`            | То же + атрибут/класс с модуля      |
| Переключатель в UI             | `data-theme` / свой composable | `useColorMode` / `UColorModeButton` |
| Системная тема                 | `@media` и/или свой код        | `preference: 'system'`              |
| Nuxt UI                        | Может не совпасть с `--ds-c-*` | Компоненты UI обычно ок             |

После выбора обновите: `nuxt.config.ts` (`colorMode`, список `modules`), комментарий в [`_dark.scss`](../../app/assets/styles/_dark.scss), этот файл (отметить выбранный вариант).

---

## Ссылки

- Канон дизайн-токенов: `skills/frontend/design-system/` (semantic tokens, `_dark.scss`).
- Как работает color-mode: обсуждение в чате / [дока модуля](https://color-mode.nuxtjs.org/).
- Практика API: [color-mode.md](./color-mode.md)
- План: [PLAN.md](../planning/PLAN.md) (пункт про тему / `nuxt.config`).
