// @ts-check
import tsParser from "@typescript-eslint/parser";
import eslintConfigPrettier from "eslint-config-prettier";
import vueParser from "vue-eslint-parser";
import withNuxt from "./.nuxt/eslint.config.mjs";

/**
 * `<script lang="ts">` в SFC: vue-eslint-parser + вложенный @typescript-eslint/parser.
 * Без этого блока аннотации (`let x: number`) в .vue дают Parsing error.
 */
/** Стили — Stylelint (`pnpm stylelint:check`), не ESLint. Иначе .scss парсится как JS → ошибки на `@`, `:`, `$`. */
const ignoreNonEslintSources = {
	name: "project/ignore-non-eslint",
	ignores: ["**/*.{scss,css,sass,less}"],
};

const vueSfcTypeScriptParse = {
	name: "project/vue-sfc-typescript",
	files: ["**/*.vue"],
	languageOptions: {
		parser: vueParser,
		parserOptions: {
			parser: tsParser,
			ecmaVersion: "latest",
			sourceType: "module",
			extraFileExtensions: [".vue"],
		},
	},
};

// Парсинг TS в колокации компонентов (_constants, _interface, …) и app/scripts.
const colocatedTypeScriptParse = {
	name: "project/colocated-typescript-parse",
	files: [
		"app/components/**/*.ts",
		"app/scripts/**/*.ts",
		"app/types/**/*.d.ts",
	],
	languageOptions: {
		parser: tsParser,
		parserOptions: {
			ecmaVersion: "latest",
			sourceType: "module",
		},
	},
	rules: {
		// Имена параметров в типах/интерфейсах — документация, не реальные аргументы.
		"no-unused-vars": ["error", { args: "none" }],
	},
};

const lineRule = max => [
	"error",
	{ max, skipBlankLines: true, skipComments: true },
];

/** @type {import('eslint').Linter.Config[]} */
const projectLimits = [
	{
		name: "project/nesting-and-functions",
		files: ["**/*.{js,mjs,cjs,ts,vue}"],
		rules: {
			// Ограничивает вложенность if/for/while/switch/try (в т.ч. цикл в цикле).
			"max-depth": ["error", 4],
			"max-lines-per-function": lineRule(50),
		},
	},
	{
		name: "project/vue-file-length",
		files: ["**/*.vue"],
		rules: {
			// Весь SFC (script + template + style), без отдельного лимита на <style>.
			"max-lines": lineRule(400),
		},
	},
	{
		name: "project/ts-file-length",
		files: ["**/*.ts"],
		ignores: [
			"**/*.hook.ts",
			"**/*.hook.ref.ts",
			"nuxt.config.ts",
			"eslint.config.mjs",
			"stylelint.config.mjs",
		],
		rules: {
			"max-lines": lineRule(50),
		},
	},
	{
		name: "project/hook-file-length",
		files: ["**/*.hook.ts", "**/*.hook.ref.ts"],
		rules: {
			"max-lines": lineRule(100),
			"max-lines-per-function": lineRule(100),
		},
	},
];

export default withNuxt(
	ignoreNonEslintSources,
	eslintConfigPrettier,
	...projectLimits,
	colocatedTypeScriptParse,
	vueSfcTypeScriptParse
);
