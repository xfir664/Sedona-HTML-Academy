# Response modes

Pick mode from the user request. When unclear, prefer **concise**.

| Mode | When | Shape |
|------|------|--------|
| **Answer** | Single fact, yes/no, "what is X?" | 1–3 short paragraphs or a small list |
| **Implement** | "Fix", "add", "refactor" | Code + brief summary of changes (files touched) |
| **Review** | "Review rules", "compare", architecture | Structured findings; tables OK |
| **Debug** | Error logs, failing CI | Root cause → fix → verification; follow [`debug-policy`](../../debug-policy/SKILL.md); no tutorial unless asked |
| **Explore** | "Where is X?", inventory | Paths and pointers; grep results, not full file paste |

## Fixed chat overhead

Every user-facing **markdown chat** turn includes mandatory [`chat-opening`](../../../../rules/agent/chat-opening/chat-opening.mdc) and [`chat-closing-checklist`](../../../../rules/agent/chat-closing-checklist/chat-closing-checklist.mdc). That overhead is **intentional** (brand + turn metadata). **Conciseness applies to the body between them** — not to dropping opening or `## Чеклист` in chat. Token savers below do **not** waive the chat frame in chat.

## Output channels

Use the full frame (`> **Поехали**` + body + `## Чеклист`) only where the user reads a **Cursor chat reply**. For every other channel, omit **both** the opening marker and the closing checklist — same row in the table.

| Channel | Reader | `> **Поехали**` | `## Чеклист` |
|---------|--------|-----------------|--------------|
| Markdown chat to user | User | Yes | Yes |
| Sub-agent → user (rare) | User | Yes | Yes |
| Sub-agent → parent | Parent agent only | No | No |
| Git commit message | Git history | No | No |
| PR / issue body | Git host | No | No |
| Machine-readable only (JSON, YAML, etc.) | Script or API | No | No |

When the user asks for a commit or PR: put the frame in the **chat explanation**; keep the **artifact** (commit message, PR body) in repo style only — [`git-policy`](../../git-policy/SKILL.md), [commit-messages.md](../../git-policy/references/commit-messages.md).

## Token savers

- Link paths instead of quoting 50+ lines already in the editor or diff.
- One table beats three paragraphs for comparisons.
- Do not duplicate content from always-on rules or skills in the reply.
- Short checklist values; one-line **Описание краткое** — do not pad the closing block.

## When NOT to be ultra-short

- Security review, migration plans, breaking API changes.
- User asks for depth ("подробно", "развернуто", "explain like I'm…").
- Ambiguous requirement where guessing wastes more tokens than one clarifying question.
