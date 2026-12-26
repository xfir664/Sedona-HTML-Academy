# Discovering lint / check commands

Search in the **repo root** (or touched package root) before assuming a command.

## Priority order

1. **Stack rules** in `.cursor/rules/`, `lint-after-edits.mdc`, or project README — use that command first.
2. **package.json** scripts — collect **all** lint/check scripts, not only `lint:check` (see [§ Multiple linters](#multiple-linters)).
3. **Python:** `pyproject.toml` / `Makefile` / `tox.ini` — `ruff check`, `pylint`, `flake8`, `make lint`.
4. **.NET:** `dotnet format --verify-no-changes`, `dotnet build` with analyzers, solution README.
5. **C/C++:** `clang-tidy`, `make check`, CMake test targets, CI workflow steps.
6. **CI config** (`.github/workflows`, GitLab CI): copy the lint step command used on PRs.

## Multi-root workspaces

- Edit in a Nest app root → lint from that root, not monorepo parent (unless parent rule says otherwise).
- Touched **2+** packages → run check in **each** (e.g. `templates/.cursor` monorepo rule).

## Auto-fix

Use project auto-fix only when documented (`lint:fix`, `ruff check --fix`, `eslint --fix`) and only on paths you changed.

## Multiple linters

Many repos run **more than one** CLI check. `lint:check` is often **ESLint only**; styles may use **Stylelint**, **Prettier** (`format:check`), or stack-specific tools.

1. In `package.json` `scripts`, list every command whose purpose is **verify** code/style (not build/test): e.g. `lint:check`, `stylelint:check`, `format:check`, `lint:css`.
2. Read **stack** `lint-after-edits.mdc` — it maps scripts → file globs and when each applies.
3. **Run every command that applies** to files you touched this turn. Do not stop after `lint:check` if you also changed `.vue` / `.scss` / `.css` and the repo has `stylelint:check`.
4. **Autofix:** use matching fix scripts only on changed paths (`lint:fix`, `stylelint --fix` via lint-staged or documented script).

If two checks apply, both must pass before the task is done.

## Nothing found

Report `не настроен в проекте`. Do not add ESLint/Ruff to a repo that does not use them.
