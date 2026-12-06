// Типы import query для nuxt-svgo (см. docs/feedback/entries/2026-12-06-docs-nuxt-svgo.md).
// Дублирует/дополняет .nuxt/types/nuxt-svgo.d.ts при svgo.dts: true после nuxt prepare.

declare module "*.svg?url_encode" {
	const dataUri: string;
	export default dataUri;
}

declare module "*.svg?raw" {
	const text: string;
	export default text;
}

declare module "*.svg?raw_optimized" {
	const text: string;
	export default text;
}

declare module "*.svg?skipsvgo" {
	import type { DefineComponent, ReservedProps, SVGAttributes } from "vue";

	const component: DefineComponent<SVGAttributes & ReservedProps>;
	export default component;
}

declare module "*.svg?component" {
	import type { DefineComponent, ReservedProps, SVGAttributes } from "vue";

	const component: DefineComponent<SVGAttributes & ReservedProps>;
	export default component;
}
