/**
 * Лимит строк в standalone `.scss` / `.css` — `plugin/file-max-lines` (400).
 * Вложенность селекторов — `max-nesting-depth`. ESLint стили не линтует.
 *
 * @type {import('stylelint').Config}
 */
export default {
	extends: [
		"stylelint-config-standard-scss",
		"stylelint-config-standard-vue/scss",
	],
	plugins: ["stylelint-file-max-lines"],
	rules: {
		"selector-class-pattern": null,
		"no-empty-source": null,
		// Вложенность селекторов в SCSS (не циклы JS; см. ESLint max-depth).
		"max-nesting-depth": 4,
		// Секционные баннеры `// ===…===` в app/assets/styles (см. main.scss).
		"scss/comment-no-empty": null,
		// Импорты как в README: `@use ".../_tokens.scss"`.
		"scss/load-no-partial-leading-underscore": null,
		"scss/load-partial-extension": null,
		// Корень Nuxt SSR (#__nuxt).
		"selector-id-pattern": null,
		// Имена keyframes в _animations.scss (fadeIn, slideInUp, …).
		"keyframes-name-pattern": null,
		// Tailwind v4 + Nuxt UI entry (app/assets/styles/nuxt-ui.css): @theme, @source, …
		"scss/at-rule-no-unknown": [
			true,
			{
				ignoreAtRules: [
					"theme",
					"source",
					"utility",
					"variant",
					"custom-variant",
				],
			},
		],
		// Только для overrides ниже; на .vue не распространяется.
		"plugin/file-max-lines": null,
	},
	overrides: [
		{
			files: ["app/**/*.{scss,css}"],
			rules: {
				"plugin/file-max-lines": [
					400,
					{
						// Плагин: одно значение; близко к ESLint skipComments (пустые строки считаются).
						ignore: "comments",
					},
				],
			},
		},
	],
	ignoreFiles: ["**/.nuxt/**", "**/dist/**", "**/.output/**"],
};
