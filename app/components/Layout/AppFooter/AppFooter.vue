<script setup lang="ts"></script>

<template>
	<footer aria-labelledby="app-footer-social-title">
		<section aria-labelledby="app-footer-social-title">
			<h2 id="app-footer-social-title">Давайте сдружимся!</h2>
			<ul>
				<li>
					<ULink
						to="https://vk.com/htmlacademy"
						target="_blank"
						rel="noopener noreferrer"
					>
						<UIcon name="i-simple-icons-vk" aria-hidden="true" />
						<span>ВКонтакте</span>
					</ULink>
				</li>
				<li>
					<ULink
						to="https://t.me/htmlacademy"
						target="_blank"
						rel="noopener noreferrer"
					>
						<UIcon name="i-simple-icons-telegram" aria-hidden="true" />
						<span>Telegram</span>
					</ULink>
				</li>
				<li>
					<ULink
						to="https://www.youtube.com/user/htmlacademyru"
						target="_blank"
						rel="noopener noreferrer"
					>
						<UIcon name="i-simple-icons-youtube" aria-hidden="true" />
						<span>YouTube</span>
					</ULink>
				</li>
			</ul>
		</section>

		<section aria-labelledby="app-footer-contacts-title">
			<h2 id="app-footer-contacts-title">Контакты</h2>
			<p>
				<ULink to="tel:+74958454545">+7 (495) 845-45-45</ULink>
			</p>
			<p>
				<ULink to="#">Заказать звонок</ULink>
			</p>
		</section>

		<p>
			<ULink
				to="https://htmlacademy.ru/"
				target="_blank"
				rel="noopener noreferrer"
			>
				<span>HTML Academy</span>
			</ULink>
		</p>
	</footer>
</template>
