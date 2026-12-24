import type { NavigationMenuItem } from "@nuxt/ui";

/** Пункты главного меню header. */
export const headerNavLinks: NavigationMenuItem[] = [
	{
		label: "Главная",
		to: "/",
	},
	{
		label: "Гостиницы",
		to: "/catalog",
	},
];
