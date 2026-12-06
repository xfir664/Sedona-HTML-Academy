import type { NavLink } from "../_interface/nav-link";

/** Пункты главного меню header. */
export const headerNavLinks: NavLink[] = [
	{
		label: "Главная",
		to: "/",
		isActive: path => path === "/",
	},
	{
		label: "Гостиницы",
		to: "/catalog",
		isActive: path => path.startsWith("/catalog"),
	},
];
