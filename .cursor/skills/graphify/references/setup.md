# Graphify setup reference

## PyPI / CLI

- Package: `graphifyy`
- Binaries: `graphify`, `graphify-mcp` (MCP — optional, separate workflow)

## Cursor project install

```bash
graphify install --platform cursor --project
# equivalent:
graphify cursor install
```

Writes: `.cursor/rules/graphify.mdc`.

`--strict` (Claude Code project hooks): blocks first raw Read/Grep until oriented — **not** the default for this template; see upstream docs before enabling.

## Ignore artifacts

```
graphify-out/
```

Optionally: `.graphifyignore` per upstream for huge vendored trees.

## Upgrade

```bash
uv tool upgrade graphifyy
graphify install --platform cursor --project
```