---
name: docs-and-files
description: >-
  Rules for creating files and documentation: prefer editing existing files,
  never write README or reports unless asked, no files created just for
  structure. Applies to every project.
---

## Prefer editing over creating

- Extend an existing file when it already owns the concern.
- Create a new file only when it has a clear, separate owner or the project layout requires it.
- Do not duplicate a file to keep an "old version" — version control does that.

## Documentation

- Do **not** create `README.md`, guides, changelogs, or summary docs unless the user asks.
- Do not write a report file to describe work already summarized in chat, unless a project rule requires it (for example a daily-reports rule in the repo).
- When docs are requested, update the existing doc set instead of starting a parallel one.
- No "notes to the reviewer" files; put explanations in the reply.

## File and folder hygiene

- No folder for a single file "for future growth"; introduce it when a second file appears.
- No helper module for a three-line function used once — keep it next to its owner (stack `clean-code` rules define the exact paths).
- Delete scratch files, sample scripts, and debug output you created; do not leave them in the tree.
- Do not add editor, OS, or personal tooling files to a shared repo.

## Generated and vendored content

- Do not hand-edit generated files; change the generator or source of truth.
- Do not commit build artifacts or downloaded dependencies.

## Naming

Match the repo's existing naming convention (case style, suffixes, test file pattern). Do not introduce a second convention.

## Reporting

List every created and modified path in the closing checklist — see [`chat-closing-checklist`](../../../rules/agent/chat-closing-checklist/chat-closing-checklist.mdc).
