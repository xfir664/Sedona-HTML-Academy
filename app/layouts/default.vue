<script setup lang="ts"></script>

<template>
	<div class="app-layout">
		<LayoutAppHeader />
		<main class="app-layout__main">
			<slot />
		</main>
		<LayoutAppFooter />
	</div>
</template>

<style scoped lang="scss">
@use "@/assets/styles/var.scss" as *;

.app-layout {
	display: flex;
	flex-direction: column;
	background-color: var(--ds-c-page-bg);
	color: var(--ds-c-text-base);
	font-size: var(--ds-fs-lg);
	line-height: var(--ds-lh-lg);
	min-height: 100vh;
	min-height: 100dvh;
	max-width: $breakpoint-desktop;
	margin: 0 auto;
	box-shadow: 0 0 15px 0 rgb(0 0 0 / 20%);
}

.app-layout__main {
	flex: 1 1 auto;
	width: 100%;
}
</style>
