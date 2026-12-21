<script setup lang="ts">
/**
 * Учебный «каркас»: как UHeader, только явно видно три именованных слота.
 * Контент снаружи попадает в <slot name="…" />, а не рисуется здесь внутри.
 */
</script>

<template>
	<section class="slot-demo-shell" aria-label="Демонстрация слотов Vue">
		<p class="slot-demo-shell__lead">
			<strong>SlotDemoShell</strong> — родитель. Подписи слева показывают, какой
			<code>name</code> у слота внутри этого файла.
		</p>

		<div class="slot-demo-shell__zones">
			<div class="slot-demo-shell__zone">
				<span class="slot-demo-shell__tag">slot name="title"</span>
				<div class="slot-demo-shell__well">
					<slot name="title">
						<span class="slot-demo-shell__fallback">fallback title</span>
					</slot>
				</div>
			</div>

			<div class="slot-demo-shell__zone slot-demo-shell__zone_center">
				<span class="slot-demo-shell__tag">default slot (без name)</span>
				<div class="slot-demo-shell__well">
					<slot>
						<span class="slot-demo-shell__fallback">fallback center</span>
					</slot>
				</div>
			</div>

			<div class="slot-demo-shell__zone">
				<span class="slot-demo-shell__tag">slot name="right"</span>
				<div class="slot-demo-shell__well">
					<slot name="right">
						<span class="slot-demo-shell__fallback">fallback right</span>
					</slot>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
.slot-demo-shell {
	padding: 16px;
	border: 2px dashed var(--ds-c-neutral-400);
	border-radius: 12px;
	background: var(--ds-c-neutral-50);
}

.slot-demo-shell__lead {
	margin: 0 0 12px;
	font-size: 14px;
	line-height: 1.4;
	color: var(--ds-c-neutral-800);
}

.slot-demo-shell__zones {
	display: grid;
	gap: 12px;

	@media (width >= 768px) {
		grid-template-columns: 1fr 1.2fr 1fr;
		align-items: start;
	}
}

.slot-demo-shell__zone {
	display: flex;
	flex-direction: column;
	gap: 6px;
}

.slot-demo-shell__tag {
	font-size: 12px;
	font-weight: 600;
	color: var(--ds-c-blue-700);
}

.slot-demo-shell__well {
	min-height: 48px;
	padding: 10px;
	border: 1px solid var(--ds-c-neutral-300);
	border-radius: 8px;
	background: var(--ds-c-white);
}

.slot-demo-shell__fallback {
	font-size: 13px;
	font-style: italic;
	color: var(--ds-c-neutral-500);
}
</style>
