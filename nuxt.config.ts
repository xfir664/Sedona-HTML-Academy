// https://nuxt.com/docs/api/configuration/nuxt-config
import { nuxtImageConfig } from "./config/image.shared.mjs";
import { sharedSvgoConfig } from "./config/svgo.shared.mjs";

export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	// SPA: без SSR на сервере. Отдельного ключа `ssg` в NuxtConfig нет — статика через `nuxt generate` / nitro.
	ssr: false,
	app: {
		head: {
			htmlAttrs: {
				lang: "ru",
			},
		},
	},

	css: ["~/assets/styles/main.scss", "~/assets/styles/nuxt-ui.css"],

	// Тема: @nuxtjs/color-mode → класс .dark на <html>; кастомная вёрстка — _tokens-color-mode.scss
	colorMode: {
		preference: "system",
		fallback: "light",
		disableTransition: true,
		classPrefix: "off-",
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
		"nuxt-svg-sprite-icon",
		"auto-skeleton-vue/nuxt",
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

	ui: {
		theme: {
			colors: [
				"primary",
				"secondary",
				"success",
				"info",
				"warning",
				"error",
				"neutral",
				"base",
			],
		},
	},

	fonts: {
		families: [{ name: "PT Sans", weights: [400, 700] }],
		processCSSVariables: true,
		provider: "bunny",
	},

	svgSprite: {
		input: "~/assets/icons",
		output: "~/assets/sprite",
		optimize: true,
		// iconsPath: false ломает dev: useSprite.dev импортирует #svg-sprite-icons (баг/ограничение модуля).
		// Чтобы скрыть витрину на проде — $production.routeRules для /_icons (редирект/404), не iconsPath: false.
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

	// Кэш геометрии AutoSkeleton в localStorage — после первого показа карточки скелетон повторяет layout (в т.ч. блок фото).
	autoSkeleton: {
		persist: true,
		version: "sedona-demo-1",
	},

	// Sourcemap для CSS в dev (канон Nuxt 4). WARN css.devSourcemap (x2) может идти от модуля/Nuxt, не от этого блока.
	vite: {
		dev: {
			sourcemap: {
				css: true,
			},
		},
	},
});
