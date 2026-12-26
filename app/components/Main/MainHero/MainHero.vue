<script setup lang="ts">
import WelcomeSedona from "~/assets/imgs/hero/welcome.svg?component";
import HeroDividerUrl from "~/assets/imgs/hero/divider.svg?url_encode";

const img = useImage();

const heroPhoto = "/img/hero/index-background.jpg";

const heroVisualStyle = computed(() => ({
	backgroundImage: `url("${img(heroPhoto, { format: "webp", quality: 80 })}")`,
	backgroundPosition: "center",
	backgroundSize: "cover",
}));

const heroDividerStyle = {
	backgroundImage: `url("${HeroDividerUrl}")`,
	backgroundPosition: "center",
	backgroundRepeat: "no-repeat",
	backgroundSize: "100% 100%",
};
</script>

<template>
	<UPageHero
		:as="{ root: 'section', title: 'h2' }"
		aria-labelledby="main-hero-title"
	>
		<template #top>
			<div :style="heroVisualStyle">
				<WelcomeSedona width="458" height="352" aria-hidden="true" />
				<div :style="heroDividerStyle" aria-hidden="true" />
			</div>
		</template>

		<template #title>
			<span id="main-hero-title" class="test-gradient">
				Седона — небольшой городок в Аризоне, заслуживающий большего!
			</span>
		</template>
		<template #description>
			<span id="main-hero-description">
				Рассмотрим причины, по которым Седона круче, чем Гранд-Каньон!
			</span>
			<UButton label="text" color="primary" variant="solid" />
		</template>
	</UPageHero>
</template>

<style scoped lang="scss"></style>
