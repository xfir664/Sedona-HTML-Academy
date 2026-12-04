---
name: grilling
description: >-
  Grill the user relentlessly about a plan, decision, or idea. Use when the user
  wants to stress-test thinking, invokes grill-me, or uses any "grill" trigger
  phrases.
---

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question and give your recommended answer. Then wait for the user's answers before the next round.

Each user-facing turn: [`chat-opening`](../../../rules/agent/chat-opening/chat-opening.mdc) → **substantive body** (frontier round or wrap-up) → [`chat-closing-checklist`](../../../rules/agent/chat-closing-checklist/chat-closing-checklist.mdc). The checklist is **metadata only** — do not repeat every question in it.

Frontier round body (between opening and checklist):

```
❓ **Q1** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommended answer.

Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (filesystem, tools, etc.), delegate per [`sub-agents`](../sub-agents/SKILL.md) (Task / explore) with a fresh context to find it; do not ask the user for anything you could look up yourself. Do not block on it: a running exploration is an unsettled prerequisite, so only the questions downstream of it wait for the sub-agent to report; ask the rest of the frontier now. The _decisions_ are the user's: put each to them and wait.

The session is done when the frontier is empty: every branch of the design tree visited, nothing left silently assumed. Do not act on it until the user confirms you have reached a shared understanding.

## Canon overlays (this repo)

- User-facing text: Russian per [`agent-communication`](../agent-communication/SKILL.md); skill body stays English.
- Opening + checklist on **every** grill turn; main substance stays the Q block or final summary (see examples).
- Checklist on grill turns: **Что сделано** = round actions (e.g. «раунд 2: Q1–Q3, ждём ответы»); files `нет`; **Линтер** / **Тесты** = `не применимо` unless you touched code.
- No spec files by default — [`docs-and-files`](../docs-and-files/SKILL.md).
- Complements [`unknowns-discovery`](../unknowns-discovery/SKILL.md) (repo/code blindspots) before implementation.

Ungrillable topics (need a prototype to react to): stop grilling, build a throwaway version, then resume. Details: [session-notes.md](references/session-notes.md).
