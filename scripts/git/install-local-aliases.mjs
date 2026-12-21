/**
 * Подключает scripts/git/project.gitconfig к .git/config (include.path).
 * Алиасы действуют только в этом клоне на этой машине.
 */
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const INCLUDE_PATH = "../scripts/git/project.gitconfig";

/**
 * @returns {string[]}
 */
function listLocalIncludePaths() {
	try {
		return execFileSync(
			"git",
			["config", "--local", "--get-all", "include.path"],
			{
				encoding: "utf8",
			}
		)
			.trim()
			.split("\n")
			.filter(Boolean);
	} catch {
		return [];
	}
}

/**
 * @returns {string}
 */
function repoRoot() {
	return execFileSync("git", ["rev-parse", "--show-toplevel"], {
		encoding: "utf8",
	}).trim();
}

function main() {
	const root = repoRoot();
	const configFile = path.join(root, "scripts", "git", "project.gitconfig");

	const includes = listLocalIncludePaths();
	const already = includes.some(entry =>
		entry.replaceAll("\\", "/").endsWith("scripts/git/project.gitconfig")
	);

	if (already) {
		process.stdout.write(
			`Git aliases: include уже настроен (${INCLUDE_PATH}).\n`
		);
		return;
	}

	execFileSync(
		"git",
		["config", "--local", "--add", "include.path", INCLUDE_PATH],
		{
			stdio: "inherit",
			cwd: root,
		}
	);

	process.stdout.write(
		`Git aliases: подключён ${INCLUDE_PATH}\n` +
			`Файл: ${configFile}\n` +
			"Используй: git sw <ветка> (нужно чистое дерево).\n" +
			"Проверка: git require-clean\n"
	);
}

const isDirectRun =
	process.argv[1] &&
	fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);

if (isDirectRun) {
	main();
}
