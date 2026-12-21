/**
 * Fail if the worktree has any changes: staged, unstaged, or untracked.
 * Exit 0 when clean; 1 with a short message and `git status --short` otherwise.
 */
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * @returns {string} Non-empty when the worktree is dirty.
 */
export function getDirtyWorktreeSummary() {
	const porcelain = execFileSync("git", ["status", "--porcelain"], {
		encoding: "utf8",
	}).trim();

	return porcelain;
}

/**
 * @returns {void}
 */
export function assertGitWorktreeClean() {
	const summary = getDirtyWorktreeSummary();

	if (!summary) {
		return;
	}

	process.stderr.write(
		"Git: есть незакоммиченные изменения (tracked и untracked).\n" +
			"Закоммить, stash или убери файлы, затем переключай ветку.\n\n"
	);
	process.stderr.write(`${summary}\n`);
	process.exit(1);
}

const isDirectRun =
	process.argv[1] &&
	fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);

if (isDirectRun) {
	assertGitWorktreeClean();
}
