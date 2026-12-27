<script setup lang="ts">
import { advantagesItems } from "./_constants/advantages-items";

const advantagesItemsUi = {
	root: "ring-[transparent] rounded-none",
	container: () => {
		const baseClass = "px-0 py-0 flex items-center";
		if (specialClassCount % 2 === 1) {
			return `${baseClass} flex-row-reverse`;
		}
		return baseClass;
	},
	wrapper: () => "",
	title: () => "",
	description: () => "",
};

let specialClassCount = 0;

const upSpecialClassCount = () => {
	specialClassCount++;
};
</script>

<template>
	<section class="main-advantages" aria-labelledby="main-advantages-title">
		<h2 id="main-advantages-title" class="visually-hidden">
			Причины, по которым Седона круче, чем Гранд-Каньон
		</h2>

		<UPageList :as="'ul'" class="flex flex-wrap flex-row">
			<UPageCard
				v-for="(item, index) in advantagesItems"
				:key="index"
				:as="{ root: 'li' }"
				:ui="advantagesItemsUi"
				class="item"
				:class="[item.isSpecial ? 'special' : '']"
			>
				{{ item.isSpecial ? upSpecialClassCount() : "" }}
				<p class="visually-hidden">{{ index + 1 }}</p>
				<template #body>
					<div
						:class="'py-[102px] px-[85px] max-w-[400px] flex item-center flex-col gap-[62px] text-center'"
					>
						<h3
							class="text-(length:--heading-3-font-size) leading-(--heading-3-line-height) font-bold uppercase"
						>
							{{ item.title }}
						</h3>
						<p
							class="text-(length:--text-md-font-size) leading-(--text-md-line-height)"
						>
							{{ item.description }}
						</p>
					</div>
				</template>
				<NuxtImg
					v-if="item.img"
					:src="item.img.imgUrl"
					:alt="item.img.imgLabel"
					class="main-advantages__item-img"
					width="800"
					height="385"
				/>
			</UPageCard>
		</UPageList>
	</section>
</template>

<style scoped lang="scss">
.item {
	background-color: color-mix(in srgb, var(--ds-c-blue-400) 12%, transparent);

	&:nth-child(odd) {
		background-color: color-mix(in srgb, var(--ds-c-blue-400) 20%, transparent);
	}

	&.special {
		color: var(--ds-c-white);
		background-color: var(--ds-c-blue-500);
	}
}
</style>
