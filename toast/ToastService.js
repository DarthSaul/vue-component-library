import { reactive } from 'vue';

/**
 * @typedef {Object} ToastOptions
 * @property {string} [title] Bold heading of the toast.
 * @property {string} [text] Body message of the toast.
 * @property {boolean} [closable] Show a close button. Does not disable auto-dismiss.
 */

/**
 * @typedef {Object} Toast
 * @property {number} id
 * @property {'info' | 'warning' | 'success' | 'error'} variant
 * @property {string} title
 * @property {string} text
 * @property {boolean} closable
 */

/**
 * @typedef {Object} ToastStore
 * @property {Toast[]} toasts The current queue, oldest first.
 * @property {(options?: ToastOptions) => number} info Queue an info toast; returns its id.
 * @property {(options?: ToastOptions) => number} warning Queue a warning toast; returns its id.
 * @property {(options?: ToastOptions) => number} success Queue a success toast; returns its id.
 * @property {(options?: ToastOptions) => number} error Queue an error toast; returns its id.
 * @property {(id: number) => void} remove Remove a toast and cancel its auto-dismiss timer.
 * @property {() => void} $reset Empty the queue and cancel every timer.
 * @property {(partial: Partial<ToastStore> | ((state: ToastStore) => void)) => void} $patch
 *   Shallow-assign state, or mutate it in a callback.
 */

/** Milliseconds before a toast removes itself. */
export const TOAST_DURATION = 5000;

// Timers live outside the reactive state: they are bookkeeping, not something
// a consumer should read, and keeping them here means a toast expires even
// when no <CnbToast /> is mounted.
const timers = new Map();
let lastId = 0;

function add(variant, { title = '', text = '', closable = false } = {}) {
	const id = ++lastId;
	state.toasts.push({ id, variant, title, text, closable });
	timers.set(
		id,
		setTimeout(() => state.remove(id), TOAST_DURATION),
	);
	return id;
}

// Methods close over `state` instead of using `this`, so they keep working
// when destructured (`const { info } = ToastService()`), as Pinia actions do.
const state = reactive({
	toasts: [],

	info: (options) => add('info', options),
	warning: (options) => add('warning', options),
	success: (options) => add('success', options),
	error: (options) => add('error', options),

	remove(id) {
		clearTimeout(timers.get(id));
		timers.delete(id);
		const index = state.toasts.findIndex((toast) => toast.id === id);
		if (index !== -1) state.toasts.splice(index, 1);
	},

	$reset() {
		timers.forEach((timer) => clearTimeout(timer));
		timers.clear();
		state.toasts = [];
	},

	$patch(partial) {
		if (typeof partial === 'function') partial(state);
		else Object.assign(state, partial);
	},
});

/**
 * Toast queue shared by the whole app. Every call returns the same reactive
 * object, so it can be called anywhere: in `setup`, in a handler after an
 * `await`, or in a plain JS module. Render the queue by mounting `<CnbToast />`
 * once near the app root.
 *
 * @returns {ToastStore}
 * @example
 * const toastStore = ToastService()
 * toastStore.info({ title: 'Saved', text: 'Your changes were saved.', closable: true })
 */
export function ToastService() {
	return state;
}
