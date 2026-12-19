<script setup lang="ts">
const props = defineProps({
	count: { type: Number, required: true },
});

const emit = defineEmits(["up-count"]);

const upCount = () => {
	emit("up-count", props.count + 1);
};
</script>

<template>
	<div>
		<p>count {{ props.count }}</p>
		<UButton @click="upCount">
			<span>Button</span>
		</UButton>
	</div>
</template>

<style scoped lang="scss"></style>
