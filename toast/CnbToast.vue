<script setup>
import { ToastService } from './ToastService.js';

const toastStore = ToastService();
</script>

<template>
	<Teleport to="body">
		<!--
			The live region is always in the DOM, so toasts added to it later are
			announced. aria-atomic="false" on the region announces only the new
			toast; aria-atomic on each toast reads its title and text together.
		-->
		<div
			class="cnb-toast"
			role="status"
			aria-live="polite"
			aria-atomic="false"
		>
			<div
				v-for="toast in toastStore.toasts"
				:key="toast.id"
				:class="['cnb-toast__item', `cnb-toast__item--${toast.variant}`]"
				aria-atomic="true"
			>
				<div class="cnb-toast__content">
					<div v-if="toast.title" class="cnb-toast__title">
						{{ toast.title }}
					</div>
					<div v-if="toast.text" class="cnb-toast__text">
						{{ toast.text }}
					</div>
				</div>
				<button
					v-if="toast.closable"
					type="button"
					class="cnb-toast__close"
					aria-label="Close notification"
					@click="toastStore.remove(toast.id)"
				>
					<svg
						viewBox="0 0 24 24"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
						aria-hidden="true"
					>
						<path
							d="M6 18L18 6M6 6l12 12"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
				</button>
			</div>
		</div>
	</Teleport>
</template>
