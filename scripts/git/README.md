# Git: чистое дерево перед сменой ветки

Проверка **tracked + untracked** (`git status --porcelain`). Работает в Git Bash, PowerShell и через Node.

## Установка (один раз на клон)

```bash
pnpm run git:install-aliases
```

Добавляет в `.git/config`:

```ini
[include]
	path = ../scripts/git/project.gitconfig
```

## Команды

| Команда             | Действие                                            |
| ------------------- | --------------------------------------------------- |
| `git require-clean` | Только проверка; exit 1, если есть любые изменения  |
| `git sw <ветка>`    | `require-clean` → `git switch`                      |
| `git sco <ветка>`   | `require-clean` → `git checkout` (ветки, не `path`) |

Встроенные `git switch` / `git checkout` **не** переопределены (избегаем рекурсии alias). Для дисциплины используй **`git sw`**.

## Скрипты напрямую

| Файл                | Когда                                                  |
| ------------------- | ------------------------------------------------------ |
| `require-clean.mjs` | Node (Windows/Linux/macOS)                             |
| `require-clean.sh`  | Git Bash / MSYS                                        |
| `require-clean.ps1` | PowerShell: `pwsh -File scripts/git/require-clean.ps1` |

## Ограничения

- Cursor / VS Code могут вызывать встроенный `git switch` в обход алиасов — UI не заблокирует.
- Алиасы **локальные** для репозитория; в `.git/config`, не в коммите (кроме этого include-файла в дереве).
