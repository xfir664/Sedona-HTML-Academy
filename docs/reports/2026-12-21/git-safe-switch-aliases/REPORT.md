# Git — безопасная смена ветки (локальные алиасы)

## Цель

Не переключать ветку при любых незакоммиченных изменениях (tracked + untracked) из CLI на Windows.

## Сделано

- `scripts/git/` — `require-clean.{mjs,sh,ps1}`, `project.gitconfig`, `install-local-aliases.mjs`, README.
- `pnpm run git:install-aliases` → `include.path` в `.git/config`.
- Алиасы: `git require-clean`, `git sw`, `git sco` (встроенные `switch`/`checkout` не переопределены).

## Проверка

1. `pnpm run git:install-aliases`
2. При грязном дереве: `pnpm run git:require-clean` → exit 1 + `git status --short`
3. После commit/stash: `git sw <ветка>`

## Осталось

- UI Cursor может вызывать `git switch` без алиасов.
