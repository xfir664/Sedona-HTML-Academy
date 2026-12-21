#!/usr/bin/env bash
# Tracked + untracked: any line from `git status --porcelain`.
set -euo pipefail

repo_root="$(git rev-parse --show-toplevel)"
node_script="${repo_root}/scripts/git/require-clean.mjs"

if [[ -f "$node_script" ]]; then
	exec node "$node_script"
fi

summary="$(git status --porcelain)"
if [[ -n "$summary" ]]; then
	printf '%s\n' \
		"Git: есть незакоммиченные изменения (tracked и untracked)." \
		"Закоммить, stash или убери файлы, затем переключай ветку." \
		"" \
		"$summary" >&2
	exit 1
fi