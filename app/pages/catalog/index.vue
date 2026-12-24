<script setup lang="ts">
useSeoMeta({
	title: "Каталог гостиниц — Седона",
	description: "Подбор гостиниц и отелей в Седоне.",
});
</script>

<template>
	<div class="catalog-page">
		<h1 class="catalog-page__title type-h1">Каталог гостиниц</h1>
		<p class="catalog-page__lead">Страница в разработке.</p>
		<GlobalSubscribeSection />
	</div>
</template>

<style scoped lang="scss">
.catalog-page {
	max-width: 1200px;
	margin: 0 auto;
	padding: var(--ds-spacing-lg) 70px;
}

.catalog-page__title {
	margin: 0 0 var(--ds-spacing-md);
}

.catalog-page__lead {
	margin: 0;
	color: var(--ds-c-text-muted, var(--ds-c-text));
}
</style>
