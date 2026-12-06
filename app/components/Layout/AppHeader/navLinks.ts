/** Пункты главного меню header. */
export const headerNavLinks = [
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
