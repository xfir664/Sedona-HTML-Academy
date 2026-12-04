# Artifact modes

Pick the **cheapest** mode that exposes the highest-blast-radius unknown earliest. Output stays in chat unless the user requests a file.

## Default modes for coding tasks

| Mode | Use when | Output in chat |
|------|----------|----------------|
| `blindspot-pass` | Unfamiliar module, auth, payments, migrations, or likely hidden traps | Top blindspots + conservative defaults |
| `reference-semantics-map` | Behavior already exists elsewhere to copy or port | What to match, what differs, what not to port |
| `tweakable-plan` | Ready to implement but human may tweak scope or approach | Plan ordered by likely human-edit points |
| `one-question-interview` | User explicitly asked for interview-style Q&A | One question per turn, blast-radius order |

## Other modes (on request or clear fit)

| Mode | Use when | Gate |
|------|----------|------|
| `teach-me-my-unknowns` | User lacks domain vocabulary or quality bar | User picks vocabulary/defaults |
| `brainstorm-prototype` | Criteria are tacit; user knows it when they see it | No real wiring until reaction |
| `mock-before-wire` | UI/flow must be seen before app changes | Throwaway mock; delete after approval |
| `option-space-brainstorm` | Problem framing may be too narrow or wide | User picks option before build |
| `implementation-notes` | Surprises mid-implementation | Log deviation in reply; conservative choice |
| `buy-in-doc` | Stakeholder alignment before build | Approval before implementation |
| `merge-readiness-quiz` | Complex change; human must understand before merge | User confirms understanding |

## Gates

- **Do not implement** while high or critical unknowns are open — see [matrix.md](matrix.md).
- **Do not wire production** after `mock-before-wire` or `brainstorm-prototype` without explicit acceptance.
- **Delete scratch artifacts** after use — [`docs-and-files`](../../docs-and-files/SKILL.md).

## Source

Adapted from [claude-skills unknowns-discovery](../../../../downloads/github/claude-skills/plugins/unknowns-discovery/skills/unknowns-discovery/SKILL.md); full workflows and templates omitted to keep the canon lean.
