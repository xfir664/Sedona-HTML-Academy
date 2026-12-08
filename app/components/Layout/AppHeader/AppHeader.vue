<script setup lang="ts">
import LogoSedona from "~/assets/imgs/logo.svg?component";
import { headerNavLinks } from "./_constants/header-nav-links";

const route = useRoute();
const colorMode = useColorMode();

const favoriteCount = 12;

const isLightTheme = computed(() => colorMode.value === "light");
const isDarkTheme = computed(() => colorMode.value === "dark");

function setLightTheme() {
	colorMode.preference = "light";
}

function setDarkTheme() {
	colorMode.preference = "dark";
}
</script>

<template>
	<header class="app-header">
		<div class="app-header__inner">
			<div class="app-header__start">
				<NuxtLink
					class="app-header__logo"
					to="/"
					aria-label="Седона — на главную"
				>
					<LogoSedona class="app-header__logo-img" aria-hidden="true" />
				</NuxtLink>

				<nav class="app-header__nav" aria-label="Основная навигация">
					<ul class="app-header__menu">
						<li
							v-for="item in headerNavLinks"
							:key="item.label"
							class="app-header__menu-item"
						>
							<NuxtLink
								class="app-header__menu-link"
								:class="{
									'app-header__menu-link--active': item.isActive(route.path),
								}"
								:to="item.to"
							>
								<span class="app-header__menu-text">{{ item.label }}</span>
							</NuxtLink>
						</li>
					</ul>
				</nav>
			</div>

			<div class="app-header__user">
				<div
					class="app-header__theme"
					role="group"
					aria-label="Тема оформления"
				>
					<UButton
						icon="i-mdi-weather-sunny"
						color="neutral"
						size="sm"
						:variant="isLightTheme ? 'solid' : 'ghost'"
						:aria-pressed="isLightTheme"
						aria-label="Светлая тема"
						@click="setLightTheme"
					/>
					<UButton
						icon="i-mdi-weather-night"
						color="neutral"
						size="sm"
						:variant="isDarkTheme ? 'solid' : 'ghost'"
						:aria-pressed="isDarkTheme"
						aria-label="Тёмная тема"
						@click="setDarkTheme"
					/>
				</div>

				<div class="app-header__actions">
					<button class="app-header__icon-btn" type="button" aria-label="Поиск">
						<SvgoSearch class="app-header__icon" aria-hidden="true" />
					</button>

					<NuxtLink
						class="app-header__icon-btn app-header__icon-btn--favorite"
						to="/catalog"
						aria-label="Избранное"
					>
						<SvgoHeart class="app-header__icon" aria-hidden="true" />
						<span class="app-header__badge" aria-hidden="true">
							{{ favoriteCount > 99 ? "99+" : favoriteCount }}
						</span>
					</NuxtLink>
				</div>

				<NuxtLink class="app-header__cta" to="/catalog"> Хочу сюда! </NuxtLink>
			</div>
		</div>
	</header>
</template>

<style scoped lang="scss">
@use "@/assets/styles/var.scss" as *;

.app-header {
	position: relative;
	z-index: var(--ds-z-sticky);
	background-color: var(--ds-c-page-bg);
	font-family: var(--ds-font-family-base);

	&__inner {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		max-width: 1200px;
		min-height: 64px;
		margin: 0 auto;
		padding: 0 70px;
	}

	&__start {
		display: flex;
		gap: 30px;
		align-items: flex-start;
		min-height: 64px;
	}

	&__logo {
		display: block;
		flex-shrink: 0;
		width: 138px;
		height: 64px;
		margin-bottom: -2px;
	}

	&__logo-img {
		display: block;
		width: 140px;
		height: 70px;
		max-width: none;
	}

	&__nav {
		display: flex;
		align-items: center;
	}

	&__menu {
		display: flex;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	&__menu-item {
		display: flex;
	}

	&__menu-link {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 20px 16px;
		color: var(--ds-c-text);
		font-size: var(--ds-fs-heading-4);
		font-weight: var(--ds-fw-bold);
		line-height: var(--ds-lh-heading-4);
		text-decoration: none;
		text-transform: capitalize;
	}

	&__menu-text {
		position: relative;
		display: block;
		white-space: nowrap;
	}

	&__menu-link--active .app-header__menu-text::after {
		position: absolute;
		top: calc(100% + 1px);
		left: 0;
		width: 100%;
		height: 2px;
		background-color: var(--ds-c-text-active);
		content: "";
	}

	&__user {
		display: flex;
		gap: 12px;
		align-items: center;
		min-height: 64px;
	}

	&__theme {
		display: flex;
		flex-shrink: 0;
		gap: var(--ds-spacing-xs);
		align-items: center;
	}

	&__actions {
		display: flex;
		align-items: center;
	}

	&__icon-btn {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 22px 12px;
		border: none;
		background: transparent;
		color: inherit;
		cursor: pointer;
		text-decoration: none;

		&--favorite {
			padding-right: 12px;
		}
	}

	&__icon {
		display: block;
		width: 20px;
		height: 20px;
		color: var(--ds-c-icon-basic);
	}

	&__badge {
		position: absolute;
		top: 11px;
		right: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 20px;
		height: 20px;
		border-radius: 10px;
		background-color: var(--ds-c-icon-text);
		color: var(--ds-c-white);
		font-size: 10px;
		font-weight: 400;
		line-height: 10px;
	}

	&__cta {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 160px;
		min-height: var(--ds-component-height-sm);
		padding: 8px 50px;
		border-radius: var(--ds-radius-sm);
		background-color: var(--ds-c-btn-basic);
		color: var(--ds-c-white);
		font-size: var(--ds-fs-btn-small);
		font-weight: var(--ds-fw-bold);
		line-height: var(--ds-lh-btn-small);
		text-align: center;
		text-decoration: none;
		text-transform: uppercase;
		white-space: nowrap;

		&:hover {
			background-color: var(--ds-c-btn-basic-hover);
		}
	}

	@media (max-width: #{$breakpoint-desktop - 1px}) {
		&__inner {
			padding: 0 var(--ds-spacing-md);
		}

		&__start {
			gap: var(--ds-spacing-md);
		}
	}

	@media (max-width: #{$breakpoint-tablet - 1px}) {
		&__inner {
			flex-wrap: wrap;
			gap: var(--ds-spacing-sm);
		}

		&__menu-link {
			padding: 12px 10px;
			font-size: var(--ds-fs-sm);
		}

		&__cta {
			width: auto;
			padding-inline: var(--ds-spacing-lg);
		}
	}
}
</style>
