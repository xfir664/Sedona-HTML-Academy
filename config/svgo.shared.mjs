/**
 * Общий SVGO для nuxt-svgo и @nuxtjs/svg-sprite (nuxt.config → svgo / svgSprite).
 * Политика: preset-default, 2 знака в path, без фиксированных width/height в выводе.
 *
 * @type {import('svgo').Config}
 */
export const sharedSvgoConfig = {
	plugins: [
		{
			name: "preset-default",
			params: {
				overrides: {
					removeViewBox: false,
					convertPathData: { floatPrecision: 2 },
				},
			},
		},
		"removeDimensions",
		"prefixIds",
	],
};
