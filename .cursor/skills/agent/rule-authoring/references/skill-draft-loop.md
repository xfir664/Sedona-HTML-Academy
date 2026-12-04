# Skill draft loop

Use when the user asks to **create or refactor** a skill or rule in the canon tree (`agent/`, `backend/`, `frontend/`) or in project `.cursor/skills/` after deploy. Adapted from upstream skill-creator workflows; no automated eval harness required.

## Loop

1. **Clarify scope** — one concern, trigger in `description`, canonical home (`agent/` vs `backend/` / `frontend/` / `design/`). See [`when-to-propose.md`](when-to-propose.md).
2. **Draft** — `SKILL.md` under ~500 lines; detail in `references/`; English instructions; match [`SKILL.md`](../SKILL.md) size and style rules.
3. **User review** — show structure and triggers; adjust from feedback (do not expand scope without agreement).
4. **Iterate** — fix wording, split references, tighten `description` for triggering (what to do / when to load).
5. **Wire** — module folder: `SKILL.md` or `<slug>/<slug>.mdc`, Russian `README.md` + `examples.md`, `references/` only for that module; link from parent index if needed; deploy to templates only as an explicit step.

## Do not

- Pull in eval scripts, benchmark variance tooling, or third-party review UIs from upstream skill packs.
- Create a new top-level `agent/` module when extending an existing one with `references/` is enough.
- Duplicate always-on rules as skills.

## Description quality

The `description` field should state **when** the skill loads: file types, user phrases, task type. One paragraph; no marketing prose.
