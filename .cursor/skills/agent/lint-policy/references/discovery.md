# Discovering lint / check commands

Search in the **repo root** (or touched package root) before assuming a command.

## Priority order

1. **Stack rules** in `.cursor/rules/`, `lint-after-edits.mdc`, or project README — use that command first.
2. **package.json** scripts: `lint`, `lint:check`, `check`, `verify`, `ci:lint`.
3. **Python:** `pyproject.toml` / `Makefile` / `tox.ini` — `ruff check`, `pylint`, `flake8`, `make lint`.
4. **.NET:** `dotnet format --verify-no-changes`, `dotnet build` with analyzers, solution README.
5. **C/C++:** `clang-tidy`, `make check`, CMake test targets, CI workflow steps.
6. **CI config** (`.github/workflows`, GitLab CI): copy the lint step command used on PRs.

## Multi-root workspaces

- Edit in a Nest app root → lint from that root, not monorepo parent (unless parent rule says otherwise).
- Touched **2+** packages → run check in **each** (e.g. `templates/.cursor` monorepo rule).

## Auto-fix

Use project auto-fix only when documented (`lint:fix`, `ruff check --fix`, `eslint --fix`) and only on paths you changed.

## Nothing found

Report `не настроен в проекте`. Do not add ESLint/Ruff to a repo that does not use them.
