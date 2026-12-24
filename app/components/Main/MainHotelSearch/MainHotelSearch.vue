<script setup lang="ts">
const checkInDate = ref("");
const checkOutDate = ref("");
const adultsCount = ref(2);
const childrenCount = ref(0);
</script>

<template>
	<section aria-labelledby="main-hotel-search-title">
		<h2 id="main-hotel-search-title">Заинтересовались?</h2>
		<p>
			Укажите предполагаемые даты поездки, и мы покажем вам лучшие предложения
			гостиниц в Седоне
		</p>

		<UForm>
			<UFormField label="Дата заезда" name="check-in">
				<UInput
					id="hotel-search-check-in"
					v-model="checkInDate"
					type="date"
					name="check-in"
				/>
			</UFormField>

			<UFormField label="Дата выезда" name="check-out">
				<UInput
					id="hotel-search-check-out"
					v-model="checkOutDate"
					type="date"
					name="check-out"
				/>
			</UFormField>

			<UFormField label="Взрослые" name="adults">
				<UInput
					id="hotel-search-adults"
					v-model.number="adultsCount"
					type="number"
					name="adults"
					min="1"
				/>
			</UFormField>

			<UFormField label="Дети" name="children">
				<UInput
					id="hotel-search-children"
					v-model.number="childrenCount"
					type="number"
					name="children"
					min="0"
				/>
			</UFormField>

			<UButton type="button" label="Найти" />
		</UForm>
	</section>
</template>
