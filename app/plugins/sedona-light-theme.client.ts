/**
 * Макет Sedona — только светлая тема.
 * Старый ключ nuxt-color-mode со значением "system" иначе тянет тему из ОС.
 */
export default defineNuxtPlugin(() => {
	const colorMode = useColorMode();

	if (colorMode.value !== "light") {
		colorMode.preference = "light";
	}
});