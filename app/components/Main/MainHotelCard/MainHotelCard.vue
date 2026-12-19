<script setup lang="ts">
import { sedonaHotelOfferButtonUi } from "~/utils/sedonaHotelOfferButtonUi";

const hotelPhotoSrc = "/img/catalog/amara-resort-spa.png";
const starCount = 4;

const hotelCardUi = {
	root: "max-w-[340px] rounded-[4px] border border-neutral-200 shadow-none ring-0 divide-y-0",
	body: "flex flex-col gap-4 p-5 sm:p-5",
	header: "hidden",
	footer: "hidden",
};

const ratingBadgeUi = {
	base: "flex min-h-[2.3125rem] flex-1 items-center justify-center rounded-[4px] bg-neutral-100 px-2 py-2 font-normal uppercase leading-5 text-default",
};
</script>

<template>
	<article class="main-hotel-card">
		<UCard :ui="hotelCardUi">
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
	</article>
</template>

<style scoped lang="scss">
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
