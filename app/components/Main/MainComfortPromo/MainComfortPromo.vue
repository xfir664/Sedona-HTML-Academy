<script setup lang="ts"></script>

<template>
	<section aria-labelledby="main-comfort-promo-title">
		<h2 id="main-comfort-promo-title">
			Приезжайте в Седону отдохнуть в комфорте и уюте!
		</h2>
		<p>Опытный персонал и качественное обслуживание!</p>

		<ul>
			<li>
				<UCard>
					<template #header>
						<h3>Жильё</h3>
					</template>
					<p>Рекомендуем пожить в настоящем мотеле, всё как в кино!</p>
				</UCard>
			</li>
			<li>
				<UCard>
					<template #header>
						<h3>Еда</h3>
					</template>
					<p>Всегда заказывайте фирменный бургер, вы не разочаруетесь!</p>
				</UCard>
			</li>
			<li>
				<UCard>
					<template #header>
						<h3>Сувениры</h3>
					</template>
					<p>Не только китайского, но и местного производства!</p>
				</UCard>
			</li>
		</ul>
	</section>
</template>
