/** Пункт основного меню в шапке. */
export interface NavLink {
	label: string;
	to: string | { path: string; hash?: string };
	isActive(path: string): boolean;
}
