<script setup lang="ts">
const props = defineProps({
	count: { type: Number, default: 0 },
});

const emit = defineEmits(["up-count"]);

const upCount = () => {
	emit("up-count", props.count + 1);
};
</script>

<template>
	<div class="test-comp">
		<h2 class="test-comp__heading">Урок: слоты в Vue (папка TestComp)</h2>

		<!--
			Ниже мы НЕ рисуем три колонки сами — мы отдаём куски разметки в SlotDemoShell.
			#title = v-slot:title → попадёт в <slot name="title" /> внутри SlotDemoShell.vue
			#right  = v-slot:right  → попадёт в <slot name="right" />
			Всё без # / без template → default slot (центр).
		-->
		<TestCompSlotDemoShell>
			<template #right>
				<span class="test-comp__pill test-comp__pill_title"
					>мой контент для #title</span
				>
			</template>

			<UButton
				class="test-comp__center-btn"
				color="primary"
				block
				@click="upCount"
			>
				default slot: счётчик {{ count }} (клик +1)
			</UButton>

			<template #title>
				<UButton color="secondary" size="sm" @click="upCount">
					#right: ещё +1
				</UButton>
			</template>
		</TestCompSlotDemoShell>

		<p class="test-comp__note">
			<code>&lt;template #right&gt;</code> — это не отдельный блок на странице,
			а «упаковка» для слота: в DOM остаётся только то, что внутри (кнопка), а
			Vue вставляет её в место <code>&lt;slot name="right" /&gt;</code> у
			родителя.
		</p>

		<details class="test-comp__details">
			<summary>Тот же приём у Nuxt UI — <code>UHeader</code></summary>
			<UHeader class="test-comp__header">
				<template #title>
					<span class="test-comp__pill test-comp__pill_title"
						>UHeader #title</span
					>
				</template>

				<span class="test-comp__pill">UHeader default (центр)</span>

				<template #right>
					<UColorModeButton />
				</template>
			</UHeader>
		</details>
	</div>
</template>

<style scoped lang="scss">
.test-comp {
	display: flex;
	flex-direction: column;
	gap: 16px;
	max-width: 960px;
	margin: 24px auto;
	padding: 0 16px;
}

.test-comp__heading {
	margin: 0;
	font-size: 20px;
}

.test-comp__pill {
	display: inline-block;
	padding: 6px 10px;
	font-size: 13px;
	border-radius: 6px;
	background: var(--ds-c-accent-100, var(--ds-c-neutral-200));
	color: var(--ds-c-neutral-900);
}

.test-comp__pill_title {
	background: var(--ds-c-blue-100);
	color: var(--ds-c-blue-900);
}

.test-comp__center-btn {
	width: 100%;
}

.test-comp__note {
	margin: 0;
	font-size: 14px;
	line-height: 1.5;
	color: var(--ds-c-neutral-700);
}

.test-comp__details {
	font-size: 14px;
}

.test-comp__header {
	margin-top: 8px;
}
</style>
