<script setup lang="ts">
import WelcomeSedona from "~/assets/imgs/hero/welcome.svg?component";
import HeroDividerUrl from "~/assets/imgs/hero/divider.svg?url_encode";

const img = useImage();

const heroPhoto = "/imgs/hero/index-background.jpg";

const heroVisualStyle = computed(() => ({
	backgroundImage: `url("${HeroDividerUrl}"), url("${img(heroPhoto, { format: "webp", quality: 80 })}")`,
	backgroundPosition: "bottom, center",
	backgroundSize: "100% 57px, cover",
	backgroundRepeat: "no-repeat",
}));

const heroUI = {
	root: "pb-[90px]",
	container: "py-0 sm:py-0 lg:py-0 px-0 sm:px-0 lg:px-0 gap-0 sm:gap-y-0",
	wrapper: "pt-[69px]",
	header: "flex flex-col items-center gap-[25px] text-center",
};
</script>

<template>
	<UPageHero
		:as="{ root: 'section', title: 'h2' }"
		aria-labelledby="main-hero-title"
		:ui="heroUI"
		title="Седона — небольшой городок в Аризоне, заслуживающий большего!"
		description="Рассмотрим причины, по которым Седона круче, чем Гранд-Каньон!"
	>
		<template #top>
			<div
				class="pt-[51px] pb-[82px] flex justify-center"
				:style="heroVisualStyle"
			>
				<WelcomeSedona width="458" height="352" aria-hidden="true" />
			</div>
		</template>
		<template #description>
			<p>Рассмотрим причины, по которым Седона круче, чем Гранд-Каньон!</p>
		</template>
	</UPageHero>
</template>

<style scoped lang="scss"></style>
