<script setup lang="ts">
import WelcomeSedona from "~/assets/imgs/hero/welcome.svg?component";
import HeroDivider from "~/assets/imgs/hero/divider.svg?component";

const heroPhoto = "/img/hero/index-background.jpg";

const img = useImage();

const heroPhotoOptimized = computed(() =>
	img(heroPhoto, {
		format: "webp",
		quality: 80,
	})
);
</script>

<template>
	<section class="main-hero" aria-labelledby="main-hero-title">
		<div class="main-hero__visual">
			<NuxtImg
				:src="heroPhoto"
				width="1200"
				height="485"
				sizes="1200px"
				format="webp"
				quality="80"
				class="main-hero__photo"
				alt=""
				aria-hidden="true"
				loading="eager"
				fetchpriority="high"
			/>
			<div class="main-hero__welcome">
				<WelcomeSedona
					width="458"
					height="352"
					class="main-hero__welcome-sedona"
					aria-hidden="true"
				/>
			</div>
			<HeroDivider class="main-hero__divider" aria-hidden="true" />
		</div>

		<div class="main-hero__intro">
			<h2 id="main-hero-title" class="main-hero__title type-h2">
				Седона — небольшой городок в Аризоне, заслуживающий большего!
			</h2>
			<p class="main-hero__subtitle">
				Рассмотрим причины, по которым Седона круче, чем Гранд-Каньон!
			</p>
		</div>
	</section>
</template>

<style scoped lang="scss">
@use "@/assets/styles/var.scss" as *;

/* Figma Hero 33515:1213 — desktop 1200×767 (photo 485 + intro ~282). Mobile/tablet: пропорции. */
.main-hero {
	width: 100%;
}

.main-hero__visual {
	position: relative;
	width: 100%;
	aspect-ratio: 1200 / 485;
	overflow: hidden;
}

@media (width >= $breakpoint-tablet) {
	.main-hero__visual {
		aspect-ratio: 1200 / 485;
	}
}

@media (width >= $breakpoint-desktop) {
	.main-hero__visual {
		height: 485px;
	}
}

.main-hero__photo {
	position: absolute;
	inset: 0;
	display: block;
	width: 100%;
	height: 100%;
	object-fit: cover;
	object-position: center;
}

.main-hero__welcome {
	position: absolute;
	z-index: 1;
	top: 1.5rem;
	left: 50%;
	width: min(72%, 17.5rem);
	transform: translateX(-50%);
}

@media (width >= $breakpoint-tablet) {
	.main-hero__welcome {
		top: 2.25rem;
		width: min(62%, 22.5rem);
	}
}

@media (width >= $breakpoint-desktop) {
	.main-hero__welcome {
		top: 51px;
		width: 458px;
	}
}

.main-hero__welcome-sedona {
	display: block;
	width: 100%;
	height: auto;
	aspect-ratio: 458 / 352;
}

@media (width >= $breakpoint-desktop) {
	.main-hero__welcome-sedona {
		width: 458px;
		height: 352px;
	}
}

.main-hero__divider {
	position: absolute;
	z-index: 2;
	right: 0;
	bottom: 0;
	left: 0;
	display: block;
	width: 100%;
	height: auto;
	color: var(--ds-c-page-bg);
}

.main-hero__divider :deep(path) {
	fill: currentcolor;
}

.main-hero__intro {
	padding: 2rem var(--ds-spacing-md) 2.5rem;
	text-align: center;
}

@media (width >= $breakpoint-tablet) {
	.main-hero__intro {
		padding: 3rem var(--ds-spacing-lg) 3.5rem;
	}
}

@media (width >= $breakpoint-desktop) {
	.main-hero__intro {
		min-height: 261px;
		padding: 69px var(--ds-spacing-md) 82px;
		box-sizing: border-box;
	}
}

.main-hero__title {
	max-width: 38.75rem;
	margin: 0 auto;
	color: var(--ds-c-text);
}

@media (width >= $breakpoint-tablet) {
	.main-hero__title {
		max-width: 32.5rem;
	}
}

@media (width >= $breakpoint-desktop) {
	.main-hero__title {
		max-width: 620px;
	}
}

.main-hero__subtitle {
	max-width: 40.6875rem;
	margin: var(--ds-spacing-lg) auto 0;
	color: var(--ds-c-text-second);
	font-size: var(--ds-fs-text-small);
	font-weight: var(--ds-fw-regular);
	line-height: var(--ds-lh-text-small);
}

@media (width >= $breakpoint-tablet) {
	.main-hero__subtitle {
		margin-top: 1.25rem;
		font-size: var(--ds-fs-text-blocks);
		line-height: var(--ds-lh-text-blocks);
	}
}

@media (width >= $breakpoint-desktop) {
	.main-hero__subtitle {
		max-width: 651px;
		margin-top: 25px;
		font-size: var(--ds-fs-text-basic);
		line-height: var(--ds-lh-text-basic);
	}
}

.main-hero__offer {
	display: flex;
	justify-content: center;
	padding: 0 1.25rem 2.5rem;
}

@media (width >= $breakpoint-tablet) {
	.main-hero__offer {
		padding-bottom: 3.5rem;
	}
}

@media (width >= $breakpoint-desktop) {
	.main-hero__offer {
		padding: 0 0 3rem;
	}
}
</style>
