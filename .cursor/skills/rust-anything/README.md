# rust-anything — порт и миграция на Rust

## Зачем

Пошаговый workflow для агента: **записать поведение** исходника (TS/JS, Python, Go, …), портировать **по одному юниту**, проверять `diff` / `bench` / **`gate`**. Для целого приложения — `whole-app.md`; для нового CLI — `new-app.md`.

Не заменяет Nuxt/Vue-разработку Sedona, пока вы сами не начинаете Rust-трек.

## Когда подключать skill

- «Перенеси на Rust», «ускорь hot path», «миграция библиотеки», новый **CLI на Rust**.
- План миграции с проверяемыми кейсами.

## Когда не нужен

- Обычная вёрстка/компоненты Sedona → [`frontend/nuxt-rules`](../frontend/nuxt-rules/SKILL.md).
- Бизнес-идея без кода → [`founder-board`](../founder-board/README.md).

## Установка в репозитории

Skill скопирован в `.cursor/skills/rust-anything/` (канон upstream в `SKILL.md`).

CLI также положил копию в `.agents/skills/rust-anything` (Skills CLI).

**Полный стек (опционально):** CLI + MCP для тех же шагов в Cursor:

```bash
cargo install rust-anything
rust-anything setup
```

Документация: [rustanything.ai](https://rustanything.ai/docs/introduction/quick-start) · [GitHub](https://github.com/erkamyaman/rust-anything)

Переустановка skill:

```bash
npx skills add erkamyaman/rust-anything -y
```

## Канон

[`SKILL.md`](SKILL.md) · [`whole-app.md`](whole-app.md) · [`new-app.md`](new-app.md) · папка [`languages/`](languages/)

## Справочник

Примеры: [`examples.md`](examples.md)

Security: перед доверием в проде — [отчёт Snyk на skills.sh](https://skills.sh/erkamyaman/rust-anything/rust-anything/security/snyk).
