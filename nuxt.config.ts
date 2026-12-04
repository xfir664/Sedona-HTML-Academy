// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",

  app: {
    head: {
      htmlAttrs: {
        lang: "ru",
      },
    },
  },

  css: ["~/assets/styles/main.scss"],

  // Тема: см. docs/repo/theme-strategy.md — выбор между токенами (_dark.scss / data-theme)
  // и @nuxtjs/color-mode не зафиксирован. Для связки с _dark используйте dataValue: "theme".
  colorMode: {
    preference: "system",
    fallback: "light",
    dataValue: "theme",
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

  fonts: {
    processCSSVariables: true,
    provider: "bunny",
  },

  svgSprite: {
    input: "~/assets/icons/sprite",
  },

  svgo: {
    autoImportPath: "~/assets/svg",
  },

  stylelint: {
    lintOnStart: false,
  },

  devtools: { enabled: true },

  vite: {
    dev: {
      sourcemap: {
        css: true,
      },
    },
  },
});