import { solidButtonCompoundVariants } from "./config/ui-solid-button";

export default defineAppConfig({
	ui: {
		pageHero: {
			slots: {
				title: () =>
					"m-0 p-0 max-w-[620px] text-(length:--heading-2-font-size) leading-(--heading-2-line-height) font-bold uppercase",
				description: () =>
					"mx-0 my-0 p-0 text-lg-font-size leading-(--text-lg-line-height)",
			},
			variants: {
				title: {
					true: {
						description: "mt-0",
					},
				},
			},
		},
		container: {
			base: "w-full max-w-(--ui-container) mx-auto px-0 py-0 sm:p-0 lg:p-0 sm:px-0 lg:px-0 sm:py-0 lg:py-0",
		},
		colors: {
			primary: "accent",
			secondary: "green",
			base: "basic",
		},
		header: {
			slots: {
				root: "static",
				container: "max-w-300 py-0 px-[70px] sm:px-[70px] lg:px-[70px]",
				left: "gap-[30px]",
				right: "gap-[30px]",
			},
		},
		button: {
			compoundVariants: [...solidButtonCompoundVariants],
		},
	},
});
