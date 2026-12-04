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
.app-layout {
	display: flex;
	flex-direction: column;
	min-height: 100vh;
	min-height: 100dvh;
}

.app-layout__main {
	flex: 1 1 auto;
	width: 100%;
}
</style>