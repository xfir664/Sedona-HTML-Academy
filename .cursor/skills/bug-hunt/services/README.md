# Bug-hunt services

Vendored **skill bundles** and external toolkits the [`bug-hunt`](../SKILL.md) orchestrator may call. Not part of `agent/` / `backend/` / `frontend/` / `design/`.

| Service | Path | Role |
|---------|------|------|
| **claude-bughunter** | [claude-bughunter/README.md](./claude-bughunter/README.md) | Bug bounty / external red-team skill packs (`hunt-*`, methodology) |

Add a new service: `services/<name>/README.md` + one row here + routes in [`../references/vendor-routes.md`](../references/vendor-routes.md).