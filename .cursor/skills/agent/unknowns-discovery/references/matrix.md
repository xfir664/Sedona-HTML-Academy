# Unknowns matrix

Use in chat as compressed bullets, not a full document unless the user asks.

## Matrix template

```markdown
## Unknowns matrix

### Known knowns
- [Explicit fact or constraint]

### Known unknowns
| Question | Why it matters | Resolution |
|----------|----------------|------------|

### Unknown knowns
| Tacit criterion | How to reveal | Feedback needed |
|-----------------|---------------|-------------------|

### Unknown unknown candidates
| Area | Why risk may be hidden | Discovery done |
|------|------------------------|----------------|

### Highest-blast-radius unknown
[One sentence]

### Recommended artifact mode
[From artifact-modes.md]
```

## Blindspot card (when severity ≥ medium)

```markdown
### Blindspot: [name]
- Severity: low | medium | high | critical
- Evidence: [paths, tests, commits inspected]
- Map assumed: [what the prompt implied]
- Territory shows: [actual constraint]
- Failure mode: [what breaks if ignored]
- Conservative default: [if proceeding]
- Stop: [when to pause]
```

## Severity guide

| Level | Meaning | Gate |
|-------|---------|------|
| low | Reversible, local | Note as `ASSUMED` and proceed |
| medium | Wrong choice wastes a turn or needs rework | Resolve or get explicit acceptance |
| high | Cross-module, contract, or data impact | Block implementation |
| critical | Security, data loss, compliance | Stop immediately |

## After the matrix

1. Pick one artifact mode from [artifact-modes.md](artifact-modes.md).
2. Batch blocking questions — [`when-to-ask`](../../when-to-ask/SKILL.md).
3. Implement or present a gated plan.
