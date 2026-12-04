<script setup lang="ts">
type NavLink = {
	label: string;
	to: string | { path: string; hash?: string };
	isActive: (path: string) => boolean;
};

const route = useRoute();

const favoriteCount = 12;

const navLinks: NavLink[] = [
	{
		label: "Главная",
		to: "/",
		isActive: (path) => path === "/",
	},
	{
		label: "О Седоне",
		to: { path: "/", hash: "#about" },
		isActive: () => false,
	},
	{
		label: "Гостиницы",
		to: "/catalog",
		isActive: (path) => path.startsWith("/catalog"),
	},
];
</script>

<template>
	<header class="app-header">
		<div class="app-header__inner">
			<div class="app-header__start">
				<NuxtLink class="app-header__logo" to="/" aria-label="Седона — на главную">
					<img
						class="app-header__logo-img"
						src="/img/logo/sedona.svg"
						width="140"
						height="70"
						alt=""
					/>
				</NuxtLink>

				<nav class="app-header__nav" aria-label="Основная навигация">
					<ul class="app-header__menu">
						<li
							v-for="item in navLinks"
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
				<div class="app-header__actions">
					<button class="app-header__icon-btn" type="button" aria-label="Поиск">
						<img
							class="app-header__icon"
							src="/img/icons/search.svg"
							width="20"
							height="20"
							alt=""
						/>
					</button>

					<NuxtLink
						class="app-header__icon-btn app-header__icon-btn--favorite"
						to="/catalog"
						aria-label="Избранное"
					>
						<img
							class="app-header__icon"
							src="/img/icons/heart.svg"
							width="20"
							height="20"
							alt=""
						/>
						<span class="app-header__badge" aria-hidden="true">
							{{ favoriteCount }}
						</span>
					</NuxtLink>
				</div>

				<NuxtLink class="app-header__cta" to="/catalog">
					Хочу сюда!
				</NuxtLink>
			</div>
		</div>
	</header>
</template>

<style scoped lang="scss">
@use "@/assets/styles/var.scss" as *;

.app-header {
	position: relative;
	z-index: var(--z-sticky);
	background-color: var(--c-page-bg);
	font-family: var(--font-family-base);

	&__inner {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		max-width: var(--layout-max-width);
		min-height: var(--header-height);
		margin: 0 auto;
		padding: 0 var(--layout-padding-x);
	}

	&__start {
		display: flex;
		gap: 30px;
		align-items: flex-start;
		min-height: var(--header-height);
	}

	&__logo {
		display: block;
		flex-shrink: 0;
		width: 138px;
		height: var(--header-height);
	}

	&__logo-img {
		display: block;
		width: var(--logo-width);
		height: var(--logo-height);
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
		color: var(--c-text);
		font-size: var(--fs-heading-4);
		font-weight: var(--fw-bold);
		line-height: var(--lh-heading-4);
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
		background-color: var(--c-text-active);
		content: "";
	}

	&__user {
		display: flex;
		gap: 20px;
		align-items: center;
		min-height: var(--header-height);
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
		background-color: var(--c-icon-text);
		color: var(--c-white);
		font-size: 10px;
		font-weight: 400;
		line-height: 10px;
	}

	&__cta {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 160px;
		min-height: var(--component-height-sm);
		padding: 8px 50px;
		border-radius: var(--radius-sm);
		background-color: var(--c-btn-basic);
		color: var(--c-white);
		font-size: var(--fs-btn-small);
		font-weight: var(--fw-bold);
		line-height: var(--lh-btn-small);
		text-align: center;
		text-decoration: none;
		text-transform: uppercase;
		white-space: nowrap;

		&:hover {
			background-color: var(--c-btn-basic-hover);
		}
	}

	@media (max-width: #{$breakpoint-desktop - 1px}) {
		&__inner {
			padding: 0 var(--spacing-md);
		}

		&__start {
			gap: var(--spacing-md);
		}
	}

	@media (max-width: #{$breakpoint-tablet - 1px}) {
		&__inner {
			flex-wrap: wrap;
			gap: var(--spacing-sm);
		}

		&__menu-link {
			padding: 12px 10px;
			font-size: var(--fs-sm);
		}

		&__cta {
			width: auto;
			padding-inline: var(--spacing-lg);
		}
	}
}
</style>