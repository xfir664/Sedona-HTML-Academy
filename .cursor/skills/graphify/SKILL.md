---
name: graphify
description: >-
  Use Graphify CLI to build and query a local dependency graph before broad
  Read/Grep exploration. Use for unfamiliar code, cross-file refactors, impact
  analysis, and subagent orientation. Requires graphifyy on PATH.
---

## Prerequisite

Graphify is **not** an npm package. Install once per machine:

```bash
uv tool install graphifyy
```

Verify: `graphify --version`.

Upstream: [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify). Docs: [agents overview](https://docs.graphify.com/open-source/agents/overview).

## Project wiring (Cursor)

From the **package root that holds app source** (e.g. Nuxt app, Nest service):

```bash
graphify install --platform cursor --project
```

This writes `.cursor/rules/graphify.mdc` (exploration policy). Regenerate after upgrading `graphifyy`; do not hand-edit unless the team documents overrides.

Add `graphify-out/` to that package's `.gitignore` (build artifact).

## Build the graph

Run from the same package root:

| Goal | Command |
|------|---------|
| First index, no LLM / API key | `graphify extract . --code-only` |
| Faster rebuild after edits | `graphify update .` |
| Full semantic edges (needs API) | `graphify extract .` (see upstream flags) |

Outputs: `graphify-out/graph.json`, `GRAPH_REPORT.md`, optional `graph.html`.

**Monorepo:** one graph per deployable app directory — do not assume `graphify-out/` at repo root unless you extracted there. Pass `--graph <path>/graphify-out/graph.json` when the shell cwd differs.

## Agent workflow

When `graphify-out/graph.json` exists for the target package:

1. **Orient** with CLI (prefer over reading many files whole):
   - `graphify query "<question>"`
   - `graphify path "<symbolA>" "<symbolB>"`
   - `graphify explain "<symbol or file>"`
2. **Read** only the `file:line` regions the graph names, or files you will edit.
3. **After** changing parsed source files: `graphify update .` in that package.

Use normal Grep/Read when:

- No graph yet (run `extract` first).
- Task is rules/docs-only with no code graph.
- Dynamic/runtime-only behavior (graph misses some DI and framework wiring).

## Subagents

When delegating code exploration, state the package root and graph path, and require `graphify query` / `path` / `explain` before bulk Read/Grep if `.cursor/rules/graphify.mdc` is active for that project.

## Limits

- Tree-sitter AST + optional semantic inference — not a substitute for tests or runtime debugging.
- Vue SFC templates may yield sparse symbols; combine graph hits with targeted Read.
- Do not commit `graphify-out/` unless the team explicitly versions graphs.

## Related modules

- [`shell-policy`](../agent/shell-policy/SKILL.md) — tiering long extracts.
- [`sub-agents`](../agent/sub-agents/SKILL.md) — pass graph path in delegated prompts.
- [`bug-hunt`](../bug-hunt/SKILL.md) — security passes may still need dedicated tools.