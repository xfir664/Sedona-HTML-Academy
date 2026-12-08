/**
 * Общие настройки растра для @nuxt/image (nuxt.config → image).
 * Значения quality и 1x/2x совпадают с _localScripts/optimize-images.js
 * (QUALITY = 80, RETINA_SCALES = [1, 2]); скрипт не импортирует этот файл.
 *
 * Брейкпоинты screens — в паре с app/assets/styles/var.scss ($breakpoint-*).
 */

/** @type {number} */
export const imageQuality = 80;

/** @type {readonly [1, 2]} */
export const imageDensities = [1, 2];

/** @type {readonly ['webp']} */
export const imageFormats = ["webp"];

/**
 * Имена экранов для атрибута sizes (`sm:100vw`, `md:1200px`, …).
 * @type {Record<string, number>}
 */
export const imageScreens = {
	xs: 320,
	sm: 768,
	md: 1200,
};

/**
 * Конфиг секции `image` для defineNuxtConfig.
 * @type {import('@nuxt/image').ModuleOptions}
 */
export const nuxtImageConfig = {
	quality: imageQuality,
	densities: [...imageDensities],
	format: [...imageFormats],
	screens: { ...imageScreens },
	domains: [],
};
