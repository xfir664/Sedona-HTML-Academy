# Примеры — package-managers

## Сценарий 1 — Установка зависимости

**User:** Поставь `class-validator`.

**Agent:** Смотрит корень: при `pnpm-lock.yaml` выполняет `pnpm add class-validator`, не создаёт `package-lock.json`.

## Сценарий 2 — Чужой lockfile

**User:** Запусти `npm install` в Nest-проекте.

**Agent:** Видит `pnpm-lock.yaml` → использует `pnpm install`, объясняет почему.

## Сценарий 3 — Новый клон без lockfile

**User:** Инициализируй зависимости в пустом форке.

**Agent:** Предлагает `pnpm install` / инициализацию через pnpm, если lockfile ещё нет и это наш шаблон.
