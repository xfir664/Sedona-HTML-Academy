# Service: claude-bughunter

**Vendor tree:** в каноне `skills/bug-hunt/services/claude-bughunter/` (snapshot, без вложенного `.git`).

| Resource | Path (от корня `.new-ai-rules`) |
|----------|----------------------------------|
| Vendor README | `skills/bug-hunt/services/claude-bughunter/README.md` |
| Skill catalog (85) | `skills/bug-hunt/services/claude-bughunter/docs/skills.md` |
| Интеграция / update | `skills/bug-hunt/services/claude-bughunter/CANON.md` |
| Snapshot commit | `skills/bug-hunt/services/claude-bughunter/VENDOR-SNAPSHOT.md` |
| Install (Claude Code) | `skills/bug-hunt/services/claude-bughunter/INSTALL.md` |

## How agents use it from Cursor

1. Follow [`../../SKILL.md`](../../SKILL.md) — pick **1–3** skills from [`../../references/vendor-routes.md`](../../references/vendor-routes.md).
2. Read playbooks at `skills/bug-hunt/services/claude-bughunter/skills/<skill-name>/SKILL.md`.
3. Do **not** paste full upstream wordlists or exploit steps into chat; summarize checks and repo-specific fixes.

## Methodology entry

- `skills/bug-hunt/services/claude-bughunter/skills/bb-methodology/SKILL.md`
- Recon: `web2-recon`, `recon-scope-triage` (external targets only)

For **repo-only** review, use stack rows in `vendor-routes.md`.

## Reporting

- `triage-validation`, `evidence-hygiene`
- `report-writing` / `bugcrowd-reporting` when submitting to a program