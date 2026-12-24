<script setup lang="ts">
const subscribeFormState = reactive({
	email: "",
});
</script>

<template>
	<section class="subscribe-section" aria-labelledby="subscribe-section__title">
		<h2 id="subscribe-section__title" class="subscribe-section__title">
			Подпишитесь на рассылку
		</h2>
		<p class="subscribe-section__lead">
			Только полезная информация и никакого спама, честное про жильё в Седоне
		</p>

		<div class="subscribe-section__form">
			<UForm :state="subscribeFormState">
				<UFormField label="Ваш e-mail" name="email" required>
					<UInput
						id="subscribe-section-email"
						v-model="subscribeFormState.email"
						type="email"
						name="email"
						autocomplete="email"
						required
						placeholder="Ваш e-mail"
					/>
				</UFormField>

				<UButton type="button" label="Подписаться" />
			</UForm>
		</div>
	</section>
</template>

<style scoped lang="scss"></style>
