heading

60/78 heading
30/36 heading
24/28 heading / card heading
20/24 nav link / heading / btn

btn

20/36 btn / pagination btn
20/24 nav link / heading / btn
16/20 btn / text / popup text

text

22/26 text
18/21 text / выпадающий список / card text
16/20 btn / text

input

18/24 input / checkbox
18/21 text / выпадающий список / card text
18/20 input

card text

18/21 text / выпадающий список / card text

phone

40/40 phone

breadcrum

16/21 breadcrum / input message

input message

16/21 breadcrum / input message

pop text

16/20 btn / popup text

favorite

10/10 favorite count

---

weight
bold Regular
-----------------------------------------

colors

#83b3d3; bg / icon col / btn border focus
#82b3d3; bg / btn bg / paggination bg
#68a2ca; btn hover / btn focus
#3f5e72; checkbox active check col /
#333333; text
#756157; btn bg /
#756257; active link line /
#615048; btn hover / btn focus
#7db54f; favorite /
#6c9e42; btn hover / btn focus
#ff5757; error message
#f2f2f2; page bg / inpit bg /
#E5E5E5; btn border / select border
#E6E6E6; input hover / input focus
#000000; text / icon / nav link / main content shadow / inpit text
#ffffff; text / btn text / favorite text / logo col

    // ------------------------------------------------------------------

    // Акцент (CTA, ссылки) — голубой Sedona
    --ds-c-primary: var(--ds-c-blue-500);
    --ds-c-primary-hover: var(--ds-c-blue-600);
    --ds-c-primary-active: var(--ds-c-blue-600);
    --ds-c-primary-light: var(--ds-c-neutral-100);
    --ds-c-primary-light-active: var(--ds-c-neutral-200);
    --ds-c-primary-text: var(--ds-c-white);
    --ds-c-base-bg: var(--ds-c-neutral-100);
    --ds-c-base-hover: var(--ds-c-neutral-200);
    --ds-c-base-active: var(--ds-c-neutral-300);
    --ds-c-base-text: var(--ds-c-text-second);
    --ds-c-focus-ring: rgb(130 179 211 / 45%);

    // ---------------------------------------------------------------------------
    // Шрифт — Figma: PT Sans (Regular 400, Bold 700), @nuxt/fonts в nuxt.config
    // ---------------------------------------------------------------------------

    // Figma text styles (size / line-height в px)
    // heading-1
    --ds-fs-heading-1: 60px;
    --ds-lh-heading-1: 78px;

    // heading-2
    --ds-fs-heading-2: 30px;
    --ds-lh-heading-2: 36px;

    // heading-3
    --ds-fs-heading-3: 24px;
    --ds-lh-heading-3: 28px;

    // heading-4
    --ds-fs-heading-4: 20px;
    --ds-lh-heading-4: 24px;

    // text-phone
    --ds-fs-text-phone: 40px;
    --ds-lh-text-phone: 40px;

    // text-basic
    --ds-fs-text-basic: 22px;
    --ds-lh-text-basic: 26px;

    // text-blocks
    --ds-fs-text-blocks: 18px;
    --ds-lh-text-blocks: 21px;

    // text-input
    --ds-fs-text-input: 18px;
    --ds-lh-text-input: 24px;

    // text-small
    --ds-fs-text-small: 16px;
    --ds-lh-text-small: 21px;

    // btn-small
    --ds-fs-btn-small: 16px;
    --ds-lh-btn-small: 20px;

    // btn-big
    --ds-fs-btn-big: 20px;
    --ds-lh-btn-big: 36px;

    // Алиасы для существующих var(--ds-fs-*)
    --ds-fs-xs: 12px;
    --ds-fs-sm: 14px;
    --ds-fs-base: var(--ds-fs-text-small);
    --ds-fs-md: var(--ds-fs-text-blocks);
    --ds-fs-lg: var(--ds-fs-heading-4);
    --ds-fs-xl: var(--ds-fs-heading-3);
    --ds-fs-2xl: var(--ds-fs-heading-2);
    --ds-fs-3xl: var(--ds-fs-heading-1);
    --ds-lh-tight: 1.25;
    --ds-lh-normal: 1.3125;
    --ds-lh-relaxed: 1.625;
    --ds-lh-loose: 2;

    // ---------------------------------------------------------------------------
    // Отступы, радиусы, тени
    // ---------------------------------------------------------------------------
    // spacing
    --ds-spacing-0: 0;
    --ds-spacing-xs: 4px;
    --ds-spacing-sm: 8px;
    --ds-spacing-md: 16px;
    --ds-spacing-lg: 24px;
    --ds-spacing-xl: 32px;

    // radius
    --ds-radius-sm: 4px;
    --ds-radius-md: 8px;
    --ds-radius-lg: 16px;
    --ds-radius-full: 9999px;

    // shadow
    --ds-shadow-sm: 0 1px 2px rgb(0 0 0 / 10%);
    --ds-shadow-md: 0 4px 12px rgb(0 0 0 / 15%);

    // transition
    --ds-transition-base: all 0.2s ease;

    // component-height
    --ds-component-height-sm: 36px;
    --ds-component-height-md: 40px;
    --ds-component-height-lg: 48px;

    // z-index
    --ds-z-dropdown: 100;
    --ds-z-sticky: 200;
    --ds-z-fixed: 300;
    --ds-z-modal-backdrop: 400;
    --ds-z-modal: 500;
    --ds-z-popover: 600;
    --ds-z-tooltip: 700;

    // duration
    --ds-duration-fast: 150ms;
    --ds-duration-base: 300ms;
    --ds-duration-slow: 500ms;

    // Background

    --ds-c-bg-surface: var(--ds-c-white);
    --ds-c-bg-section-blue: var(--ds-c-blue-500);
    --ds-c-bg-section-blue-alt: var(--ds-c-blue-400);
    --ds-c-form-control-border: var(--ds-c-neutral-300);
    --ds-c-form-control-bg: var(--ds-c-neutral-100);
    --ds-c-border: var(--ds-c-form-control-border);
    --ds-c-input-bg: var(--ds-c-form-control-bg);
    --ds-c-input-bg-hover: var(--ds-c-neutral-200);
    --ds-c-input-text: var(--ds-c-input-text-base);
    --ds-c-form-element-1: var(--ds-c-form-control-border);
    --ds-c-form-element-2: var(--ds-c-form-control-bg);
    --ds-c-btn-basic: var(--ds-c-btn-base-bg);
    --ds-c-btn-basic-hover: var(--ds-c-btn-base-hover-bg);
    --ds-c-btn-second: var(--ds-c-btn-primary-bg);
    --ds-c-btn-second-hover: var(--ds-c-btn-primary-hover-bg);
    --ds-c-btn-select: var(--ds-c-btn-secondary-bg);



    --ds-c-outline-hover: var(--ds-c-blue-400);
    --ds-c-outline-focus-select: var(--ds-c-blue-550);

// ============================================================================
// ТИПОГРАФИКА
//
// 1) Классы .type-*
// 2) .title--_, .text--_, .subtitle--* — адаптивные варианты шаблона.
// ============================================================================

@use "sass:map";
@use "./var.scss" as *;
@use "./mixins" as *;

// --- Figma (desktop-first, токены) -----------------------------------------

.type-h1 {
@include type-base(
var(--ds-fs-heading-1),
var(--ds-lh-heading-1),
var(--ds-fw-bold)
);
}

.type-h2 {
@include type-base(
var(--ds-fs-heading-2),
var(--ds-lh-heading-2),
var(--ds-fw-bold)
);
}

.type-h3 {
@include type-base(
var(--ds-fs-heading-3),
var(--ds-lh-heading-3),
var(--ds-fw-bold)
);
}

.type-h4 {
@include type-base(
var(--ds-fs-heading-4),
var(--ds-lh-heading-4),
var(--ds-fw-bold)
);
}

.type-text-phone {
@include type-base(
var(--ds-fs-text-phone),
var(--ds-lh-text-phone),
var(--ds-fw-regular)
);
}

.type-text-basic {
@include type-base(
var(--ds-fs-text-basic),
var(--ds-lh-text-basic),
var(--ds-fw-regular)
);
}

.type-text-blocks {
@include type-base(
var(--ds-fs-text-blocks),
var(--ds-lh-text-blocks),
var(--ds-fw-regular)
);
}

.type-text-input {
@include type-base(
var(--ds-fs-text-input),
var(--ds-lh-text-input),
var(--ds-fw-regular)
);
}

.type-text-small {
@include type-base(
var(--ds-fs-text-small),
var(--ds-lh-text-small),
var(--ds-fw-regular)
);
}

.type-text-second {
@include type-base(
var(--ds-fs-text-basic),
var(--ds-lh-text-basic),
var(--ds-fw-regular),
var(--ds-c-text-second)
);
}

.type-btn-text-sm {
@include type-base(
var(--ds-fs-btn-small),
var(--ds-lh-btn-small),
var(--ds-fw-bold)
);

    text-transform: uppercase;

}

.type-btn-text-lg {
@include type-base(
var(--ds-fs-btn-big),
var(--ds-lh-btn-big),
var(--ds-fw-bold)
);

    text-transform: uppercase;

}

// --- Шаблонные адаптивные варианты (ориентир — Figma на desktop) -----------

$title-variants: (
base: (
mob: 24px,
tab: 28px,
desk: 30px,
lh-mob: 1.2,
lh-tab: 1.2,
lh-desk: 1.2,
color: var(--ds-c-text),
weight: 700,
),
primary: (
mob: 20px,
tab: 24px,
desk: 24px,
lh-mob: 1.17,
lh-tab: 1.17,
lh-desk: 1.17,
color: var(--ds-c-primary),
weight: 700,
),
secondary: (
mob: 18px,
tab: 20px,
desk: 20px,
lh-mob: 1.2,
lh-tab: 1.2,
lh-desk: 1.2,
color: var(--ds-c-text-second),
weight: 700,
),
);
$subtitle-variants: (
base: (
mob: 18px,
tab: 20px,
desk: 24px,
lh-mob: 1.17,
lh-tab: 1.17,
lh-desk: 1.17,
color: var(--ds-c-text),
weight: 700,
),
primary: (
mob: 16px,
tab: 18px,
desk: 20px,
lh-mob: 1.2,
lh-tab: 1.2,
lh-desk: 1.2,
color: var(--ds-c-primary),
weight: 700,
),
secondary: (
mob: 16px,
tab: 18px,
desk: 18px,
lh-mob: 1.17,
lh-tab: 1.17,
lh-desk: 1.17,
color: var(--ds-c-text-second),
weight: 400,
),
);
$text-variants: (
base: (
mob: 14px,
tab: 16px,
desk: 16px,
lh-mob: 1.31,
lh-tab: 1.31,
lh-desk: 1.31,
color: var(--ds-c-text),
weight: 400,
),
primary: (
mob: 14px,
tab: 16px,
desk: 16px,
lh-mob: 1.31,
lh-tab: 1.31,
lh-desk: 1.31,
color: var(--ds-c-primary),
weight: 400,
),
secondary: (
mob: 13px,
tab: 14px,
desk: 18px,
lh-mob: 1.17,
lh-tab: 1.17,
lh-desk: 1.17,
color: var(--ds-c-text-second),
weight: 400,
),
);

.title {
font-family: var(--ds-font-family-base);

    @each $name, $config in $title-variants {
    	&--#{$name} {
    		@include typography-variant($config);
    	}
    }

}

.text {
font-family: var(--ds-font-family-base);

    @each $name, $config in $text-variants {
    	&--#{$name} {
    		@include typography-variant($config);
    	}
    }

}

.subtitle {
font-family: var(--ds-font-family-base);

    @each $name, $config in $subtitle-variants {
    	&--#{$name} {
    		@include typography-variant($config);
    	}
    }

}
