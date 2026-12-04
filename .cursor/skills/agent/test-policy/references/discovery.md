# Discovering test commands

Search in the **repo root** (or touched package root) before assuming a command.

## Priority order

1. **Stack rules** in `.cursor/rules/` (`testing.mdc`) or project README — use that command first.
2. **package.json** scripts: `test`, `test:unit`, `test:integration`, `test:watch`, `ci:test`.
3. **Python:** `pyproject.toml`, `Makefile`, `tox.ini` — `pytest`, `make test`, `tox`.
4. **.NET:** `dotnet test`, solution or project README.
5. **C/C++:** `ctest`, `make test`, CMake test targets.
6. **CI config** (`.github/workflows`, GitLab CI): copy the test step used on PRs.

## Narrowing scope

Run the smallest scope that covers the change, then widen if needed:

- Single file or suite: `pnpm test path/to/file.spec.ts`, `pytest tests/test_user.py`, `dotnet test --filter Name~User`
- Package in a monorepo: run from that package root
- Cross-cutting change (shared util, global filter, config): run the full suite

## Multi-root workspaces

- Edited a Nest app root → run tests from that root.
- Touched **2+** packages → run tests in **each**.

## Watch mode

Never leave a watch process running as the result of a task; use the one-shot command for verification.

## Nothing found

Report `не настроены`. Do not add Vitest, Jest, or pytest to a repo that has no test setup unless the user asks.
