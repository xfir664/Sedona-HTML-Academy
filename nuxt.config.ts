// https://nuxt.com/docs/api/configuration/nuxt-config
import { nuxtImageConfig } from "./config/image.shared.mjs";
import { sharedSvgoConfig } from "./config/svgo.shared.mjs";

export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",

	app: {
		head: {
			htmlAttrs: {
				lang: "ru",
			},
		},
	},

	css: ["~/assets/styles/main.scss", "~/assets/styles/nuxt-ui.css"],

	// Тема: см. docs/repo/theme-strategy.md — выбор между токенами (_dark.scss / data-theme)
	// и @nuxtjs/color-mode не зафиксирован. Для связки с _dark используйте dataValue: "theme".
	colorMode: {
		preference: "light",
		fallback: "light",
		dataValue: "color-mode-theme",
		disableTransition: true,
	},

	modules: [
		"@nuxt/eslint",
		"@nuxt/ui",
		"@nuxt/image",
		"@nuxt/scripts",
		"@nuxt/hints",
		"@nuxt/a11y",
		"@pinia/nuxt",
		"@pinia-orm/nuxt",
		"nuxt-svgo",
		"@nuxtjs/svg-sprite",
		"auto-skeleton-vue",
		"nuxt-swiper",
		"magic-regexp/nuxt",
		"@nuxtjs/color-mode",
		"@nuxtjs/device",
		"@nuxtjs/html-validator",
		"@nuxtjs/stylelint-module",
		"@nuxt/icon",
		"@nuxt/fonts",
	],

	components: [
		{
			path: "~/components",
			ignore: ["**/_components/**"],
		},
	],

	image: nuxtImageConfig,

	fonts: {
		families: [{ name: "PT Sans", weights: [400, 700] }],
		processCSSVariables: true,
		provider: "bunny",
	},

	svgSprite: {
		// Источники только в svg/; gen/ — вывод модуля (не сканировать вместе с input).
		input: "~/assets/sprite/svg",
		output: "~/assets/sprite/gen",
		svgoConfig: sharedSvgoConfig,
		// iconsPath: false ломает dev: useSprite.dev импортирует #svg-sprite-icons (баг/ограничение модуля).
		// Чтобы скрыть витрину на проде — $production.routeRules для /_icons (редирект/404), не iconsPath: false.
	},

	$production: {
		routeRules: {
			"/_icons": { redirect: { to: "/", statusCode: 404 } },
		},
	},

	svgo: {
		autoImportPath: "~/assets/icons",
		dts: true,
		defaultImport: "component",
		svgoConfig: sharedSvgoConfig,
	},

	stylelint: {
		lintOnStart: false,
	},

	devtools: { enabled: true },

	// Sourcemap для CSS в dev (канон Nuxt 4). WARN css.devSourcemap (x2) может идти от модуля/Nuxt, не от этого блока.
	dev: {
		sourcemap: {
			css: true,
		},
	},
});
