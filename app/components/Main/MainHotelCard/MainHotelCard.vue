<script setup lang="ts">
import { sedonaHotelOfferButtonUi } from "~/utils/sedonaHotelOfferButtonUi";

/**
 * Демо: слева Nuxt UI `USkeleton`, справа `AutoSkeleton` (тот же delay).
 * AutoSkeleton до первого захвата DOM показывает generic fallback (3 полоски «как текст»), не копию карточки.
 * После одного показа контента геометрия кэшируется (`autoSkeleton.persist` в nuxt.config) — F5 → 5 с уже «как карточка».
 */
const DEMO_HOTEL_CARD_LOAD_MS = 5000;

const hotelPhotoSrc = "/img/catalog/amara-resort-spa.png";
const starCount = 4;
const isHotelContentPending = ref(true);

const hotelCardUi = {
	root: "max-w-[340px] rounded-[4px] border border-neutral-200 shadow-none ring-0 divide-y-0",
	body: "flex flex-col gap-4 p-5 sm:p-5",
	header: "hidden",
	footer: "hidden",
};

const ratingBadgeUi = {
	base: "flex min-h-[2.3125rem] flex-1 items-center justify-center rounded-[4px] bg-neutral-100 px-2 py-2 font-normal uppercase leading-5 text-default",
};

let demoLoadTimer;

onMounted(() => {
	demoLoadTimer = window.setTimeout(() => {
		isHotelContentPending.value = false;
	}, DEMO_HOTEL_CARD_LOAD_MS);
});

onUnmounted(() => {
	if (demoLoadTimer !== undefined) {
		window.clearTimeout(demoLoadTimer);
	}
});
</script>

<template>
	<article class="main-hotel-card">
		<UCard :ui="hotelCardUi">
			<template v-if="isHotelContentPending">
				<div class="main-hotel-card__media">
					<USkeleton
						class="main-hotel-card__photo h-[212px] w-full rounded-[4px]"
					/>
				</div>

				<USkeleton class="h-7 w-4/5 rounded-[4px]" />

				<div class="main-hotel-card__meta">
					<USkeleton class="h-[1.3125rem] w-28 rounded-[4px]" />
					<USkeleton class="h-[1.3125rem] w-24 rounded-[4px]" />
				</div>

				<div class="main-hotel-card__actions">
					<USkeleton class="h-10 min-w-0 flex-1 rounded-[4px]" />
					<USkeleton class="h-10 min-w-0 flex-1 rounded-[4px]" />
				</div>

				<div class="main-hotel-card__rating">
					<USkeleton class="h-[1.0625rem] min-w-0 flex-1 rounded-[4px]" />
					<USkeleton class="h-[2.3125rem] min-w-0 flex-1 rounded-[4px]" />
				</div>
			</template>

			<template v-else>
				<div class="main-hotel-card__media">
					<NuxtImg
						:src="hotelPhotoSrc"
						width="300"
						height="212"
						sizes="300px"
						format="webp"
						quality="80"
						class="main-hotel-card__photo"
						alt="Вид из пещеры на звёздное небо — Amara Resort &amp; Spa"
						loading="lazy"
					/>
				</div>

				<h3 class="main-hotel-card__title">Amara Resort &amp; Spa</h3>

				<div class="main-hotel-card__meta">
					<p>Гостиница</p>
					<p class="main-hotel-card__price">От 4000 ₽</p>
				</div>

				<div class="main-hotel-card__actions">
					<UButton
						color="primary"
						variant="solid"
						size="md"
						to="/catalog"
						class="min-w-0"
						:ui="sedonaHotelOfferButtonUi"
					>
						подробнее
					</UButton>
					<UButton
						color="secondary"
						variant="solid"
						size="md"
						type="button"
						class="min-w-0"
						:ui="sedonaHotelOfferButtonUi"
					>
						в избранное
					</UButton>
				</div>

				<div class="main-hotel-card__rating">
					<div
						class="main-hotel-card__stars"
						role="img"
						:aria-label="`${starCount} из 5 звёзд`"
					>
						<SvgoStar
							v-for="starIndex in starCount"
							:key="starIndex"
							class="main-hotel-card__star"
							aria-hidden="true"
						/>
					</div>
					<UBadge
						color="neutral"
						variant="subtle"
						size="md"
						label="Рейтинг: 8,5"
						:ui="ratingBadgeUi"
					/>
				</div>
			</template>
		</UCard>

		<AutoSkeleton
			id="main-hotel-card-auto-skeleton-demo"
			:loading="isHotelContentPending"
			class="main-hotel-card__auto-skeleton block w-full max-w-[340px]"
			radius="4px"
		>
			<UCard v-if="!isHotelContentPending" :ui="hotelCardUi">
				<div class="main-hotel-card__media">
					<NuxtImg
						:src="hotelPhotoSrc"
						width="300"
						height="212"
						sizes="300px"
						format="webp"
						quality="80"
						class="main-hotel-card__photo"
						alt="Вид из пещеры на звёздное небо — Amara Resort &amp; Spa"
						loading="lazy"
					/>
				</div>

				<h3 class="main-hotel-card__title">Amara Resort &amp; Spa</h3>

				<div class="main-hotel-card__meta">
					<p>Гостиница</p>
					<p class="main-hotel-card__price">От 4000 ₽</p>
				</div>

				<div class="main-hotel-card__actions">
					<UButton
						color="primary"
						variant="solid"
						size="md"
						to="/catalog"
						class="min-w-0"
						:ui="sedonaHotelOfferButtonUi"
					>
						подробнее
					</UButton>
					<UButton
						color="secondary"
						variant="solid"
						size="md"
						type="button"
						class="min-w-0"
						:ui="sedonaHotelOfferButtonUi"
					>
						в избранное
					</UButton>
				</div>

				<div class="main-hotel-card__rating">
					<div
						class="main-hotel-card__stars"
						role="img"
						:aria-label="`${starCount} из 5 звёзд`"
					>
						<SvgoStar
							v-for="starIndex in starCount"
							:key="starIndex"
							class="main-hotel-card__star"
							aria-hidden="true"
						/>
					</div>
					<UBadge
						color="neutral"
						variant="subtle"
						size="md"
						label="Рейтинг: 8,5"
						:ui="ratingBadgeUi"
					/>
				</div>
			</UCard>
		</AutoSkeleton>
	</article>
</template>

<style scoped lang="scss">
.main-hotel-card {
	display: flex;
	flex-direction: column;
	gap: 1.5rem;
	align-items: center;
	width: 100%;
}

.main-hotel-card__photo {
	inset: 0;
	display: block;
	width: 100%;
	height: 100%;
	object-fit: cover;
	object-position: center;
}

.main-hotel-card__title {
	margin: 0;
	color: var(--ui-text);
	font-size: 1.5rem;
	font-weight: 700;
	line-height: 1.75rem;
}

.main-hotel-card__meta {
	display: flex;
	align-items: center;
	justify-content: space-between;
	color: var(--ui-text-muted);
	font-size: 1.125rem;
	line-height: 1.3125rem;
}

.main-hotel-card__meta p {
	margin: 0;
}

.main-hotel-card__price {
	text-align: right;
}

.main-hotel-card__actions {
	display: flex;
	gap: 20px;
	align-items: stretch;
	width: 100%;
}

.main-hotel-card__rating {
	display: flex;
	gap: 20px;
	align-items: center;
	width: 100%;
}

.main-hotel-card__stars {
	display: flex;
	flex: 1;
	gap: 0.375rem;
	align-items: center;
	min-width: 0;
}

.main-hotel-card__star {
	width: 1.125rem;
	height: 1.0625rem;
	flex-shrink: 0;
	color: var(--ui-color-secondary-400);
}
</style>
