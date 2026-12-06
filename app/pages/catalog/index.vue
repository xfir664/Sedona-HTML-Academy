<script setup lang="ts">
useSeoMeta({
	title: "Каталог гостиниц — Седона",
	description: "Подбор гостиниц и отелей в Седоне.",
});
</script>

<template>
	<div class="catalog-page">
		<h1 class="catalog-page__title sedona-h1">Каталог гостиниц</h1>
		<p class="catalog-page__lead">Страница в разработке.</p>
	</div>
</template>

<style scoped lang="scss">
.catalog-page {
	max-width: var(--layout-max-width);
	margin: 0 auto;
	padding: var(--spacing-lg) var(--layout-padding-x);
}

.catalog-page__title {
	margin: 0 0 var(--spacing-md);
}

.catalog-page__lead {
	margin: 0;
	color: var(--c-text-muted, var(--c-text));
}
</style>
