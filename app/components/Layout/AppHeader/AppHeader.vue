<script setup lang="ts">
import MainLogo from "~/assets/imgs/logo.svg?component";
import { headerNavLinks } from "./_constants/header-nav-links";

// const route = useRoute();
// const colorMode = useColorMode();

const favoriteCount = 12;

const favoriteAriaLabel =
	favoriteCount > 0 ? `Избранное, ${favoriteCount}` : "Избранное";

// const isLightTheme = computed(() => colorMode.value === "light");
// const isDarkTheme = computed(() => colorMode.value === "dark");

// function setLightTheme() {
// 	colorMode.preference = "light";
// }

// function setDarkTheme() {
// 	colorMode.preference = "dark";
// }

const beforeClass =
	"data-[active]:before:content-[''] [active]:before:absolute data-[active]:before:z-0 data-[active]:before:inset-y-auto data-[active]:before:top-auto data-[active]:before:bottom-[-1px] data-[active]:before:h-[2px] data-[active]:before:w-full data-[active]:before:max-w-[calc(100%-32px)] data-[active]:before:rounded-none data-[active]:before:bg-(--ds-c-brown-500) data-[active]:before:left-[50%] data-[active]:before:translate-x-[-50%]";

const headerNavUI = {
	item: "p-[0]",
	link:
		"relative w-auto px-[16px] py-[20px] text-[20px] leading-[24px] font-bold " +
		"text-(--ds-c-text-base) hover:opacity-60 focus-visible:opacity-60 active:opacity-30 " +
		"transition-all duration-300 bg-transparent" +
		beforeClass,
	linkLabel: "relative w-fit shrink-0",
};

const headerIconUI = {
	base:
		"gap-0 px-[12px] py-[22px] text-(--icon-color-base) hover:bg-transparent focus-visible:bg-transparent active:bg-transparent " +
		"rounded-none hover:opacity-60 focus-visible:opacity-60 active:opacity-30 focus-visible:opacity-60 " +
		"transition-all duration-300 ease-in-out",
	leadingIcon: "size-auto shrink-0 overflow-visible p-0",
	label: "sr-only",
};

const headerFavoriteBadgeClass =
	"pointer-events-none absolute left-[8px] top-[-11px] z-1 flex size-[20px] items-center justify-center " +
	"rounded-full bg-green-500 p-[5px] pl-[4px] text-[10px] leading-[10px] font-normal text-(--icon-color-secondary)";
</script>

<template>
	<UHeader>
		<template #left>
			<ULink
				class="main-logo hover:opacity-60 focus-visible:opacity-60 active:opacity-30 transition-all duration-300 ease-in-out"
				to="/"
			>
				<MainLogo width="140" height="70" />
			</ULink>
			<UNavigationMenu :ui="headerNavUI" :items="headerNavLinks" />
		</template>
		<template #right>
			<div class="flex items-center gap-0">
				<UButton
					:ui="headerIconUI"
					variant="ghost"
					color="neutral"
					aria-label="Поиск"
				>
					<template #leading>
						<SvgIcon
							class="text-(--icon-color-base)"
							name="search"
							width="20"
							height="20"
						/>
					</template>
				</UButton>
				<UButton
					:ui="headerIconUI"
					variant="ghost"
					color="neutral"
					:aria-label="favoriteAriaLabel"
				>
					<template #leading>
						<span
							class="relative inline-flex size-[20px] shrink-0 items-center justify-center overflow-visible"
						>
							<SvgIcon
								class="block text-(--icon-color-base)"
								name="heart"
								width="20"
								height="20"
							/>
							<span v-if="favoriteCount > 0" :class="headerFavoriteBadgeClass">
								{{ favoriteCount }}
							</span>
						</span>
					</template>
				</UButton>
			</div>
			<UButton
				class="w-[160px]"
				color="base"
				variant="solid"
				label="Хочу сюда!"
			>
			</UButton>
		</template>
	</UHeader>
</template>

<style scoped lang="scss">
@use "@/assets/styles/var.scss" as *;

.main-logo {
	margin-bottom: -6px;
}
</style>
