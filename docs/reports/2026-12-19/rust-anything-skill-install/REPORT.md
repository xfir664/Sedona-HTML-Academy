# Установка rust-anything в `.cursor/skills`

## Цель

Добавить skill для миграции на Rust в дерево skills репозитория (как find-skills / founder).

## Сделано

- `npx skills add erkamyaman/rust-anything -y` (временно создавал `.agents/skills/` — удалено)
- Канон в `.cursor/skills/rust-anything/` (+ `README.md`, `examples.md`); `.agents/` в `.gitignore`
- Обновлён `.cursor/skills/README.md`

## Проверка

- Папка `.cursor/skills/rust-anything/SKILL.md` существует.
- В чате: `@rust-anything` или запрос «порт на Rust» с явным skill.

## Опционально

`cargo install rust-anything` и `rust-anything setup` — MCP + глобальный skill для CLI.

## Осталось

При `npx skills update` сверять upstream `SKILL.md` с локальным README.
