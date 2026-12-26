/**
 * UButton `variant="solid"` — shared classes for app.config compoundVariants.
 * Tokens: app/assets/styles/nuxt-ui.css (--btn-*, --focus-ring-shadow-inset).
 */

/** Layout only (no font-size); use with size compounds. */
export const solidUIButtonShell =
	"py-[8px] font-bold rounded-[4px] transition-all duration-300 ease-in-out uppercase justify-center " +
	"ring-0 outline-none focus-visible:outline-none focus-visible:ring-0 " +
	"focus-visible:shadow-(--focus-ring-shadow-inset)";

export const solidUIButtonTextSm =
	"text-(--btn-text-sm-font-size) leading-(--btn-text-sm-line-height)";

export const solidUIButtonTextLg =
	"text-(--btn-text-lg-font-size) leading-(--btn-text-lg-line-height)";

const primarySolidColors =
	"bg-(--btn-primary-bg) hover:bg-(--btn-primary-bg-hover) focus-visible:bg-(--btn-primary-bg-focus) active:bg-(--btn-primary-bg-active) disabled:bg-(--btn-primary-bg-disabled) " +
	"text-(--btn-primary-text) hover:text-(--btn-primary-text-hover) focus-visible:text-(--btn-primary-text-focus) active:text-(--btn-primary-text-active) disabled:text-(--btn-primary-text-disabled)";

const secondarySolidColors =
	"bg-(--btn-secondary-bg) hover:bg-(--btn-secondary-bg-hover) focus-visible:bg-(--btn-secondary-bg-focus) active:bg-(--btn-secondary-bg-active) disabled:bg-(--btn-secondary-bg-disabled) " +
	"text-(--btn-secondary-text) hover:text-(--btn-secondary-text-hover) focus-visible:text-(--btn-secondary-text-focus) active:text-(--btn-secondary-text-active) disabled:text-(--btn-secondary-text-disabled)";

const baseSolidColors =
	"bg-(--btn-base-bg) hover:bg-(--btn-base-bg-hover) focus-visible:bg-(--btn-base-bg-focus) active:bg-(--btn-base-bg-active) disabled:bg-(--btn-base-bg-disabled) " +
	"text-(--btn-base-text) hover:text-(--btn-base-text-hover) focus-visible:text-(--btn-base-text-focus) active:text-(--btn-base-text-active) disabled:text-(--btn-base-text-disabled)";

/** Nuxt UI `ui.button.compoundVariants` for solid brand buttons. */
export const solidButtonCompoundVariants = [
	{ variant: "solid", class: solidUIButtonShell },
	{ variant: "solid", size: "sm", class: solidUIButtonTextSm },
	{ variant: "solid", size: "md", class: solidUIButtonTextSm },
	{ variant: "solid", size: "lg", class: solidUIButtonTextLg },
	{ color: "primary", variant: "solid", class: primarySolidColors },
	{ color: "secondary", variant: "solid", class: secondarySolidColors },
	{ color: "base", variant: "solid", class: baseSolidColors },
];
