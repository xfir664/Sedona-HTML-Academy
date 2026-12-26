import { solidButtonCompoundVariants } from "./config/ui-solid-button";

export default defineAppConfig({
	ui: {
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
