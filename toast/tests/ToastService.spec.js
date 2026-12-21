import { isReactive, watchEffect, nextTick } from 'vue';
import { ToastService, TOAST_DURATION } from '../ToastService.js';

describe('ToastService', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    ToastService().$reset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns the same reactive object on every call', () => {
    expect(ToastService()).toBe(ToastService());
    expect(isReactive(ToastService())).toBe(true);
  });

  it.each(['info', 'warning', 'success', 'error'])(
    '%s queues a toast of that variant with the given options',
    (variant) => {
      const toastStore = ToastService();

      const id = toastStore[variant]({ title: 'Title', text: 'Message', closable: true });

      expect(toastStore.toasts).toEqual([
        { id, variant, title: 'Title', text: 'Message', closable: true },
      ]);
    },
  );

  it('defaults closable to false and tolerates missing options', () => {
    const toastStore = ToastService();

    toastStore.info();

    expect(toastStore.toasts[0]).toMatchObject({ title: '', text: '', closable: false });
  });

  it('gives each toast a distinct id and keeps them in order', () => {
    const toastStore = ToastService();

    const first = toastStore.info({ title: 'First' });
    const second = toastStore.error({ title: 'Second' });

    expect(first).not.toBe(second);
    expect(toastStore.toasts.map((toast) => toast.title)).toEqual(['First', 'Second']);
  });

  it('remove takes out only the toast with that id', () => {
    const toastStore = ToastService();
    const first = toastStore.info({ title: 'First' });
    toastStore.info({ title: 'Second' });

    toastStore.remove(first);

    expect(toastStore.toasts.map((toast) => toast.title)).toEqual(['Second']);
  });

  it('remove ignores an unknown id', () => {
    const toastStore = ToastService();
    toastStore.info({ title: 'Only' });

    toastStore.remove(-1);

    expect(toastStore.toasts).toHaveLength(1);
  });

  it('auto-dismisses a toast after the default duration, with nothing rendering it', () => {
    const toastStore = ToastService();
    toastStore.info({ title: 'Short-lived' });

    vi.advanceTimersByTime(TOAST_DURATION - 1);
    expect(toastStore.toasts).toHaveLength(1);

    vi.advanceTimersByTime(1);
    expect(toastStore.toasts).toHaveLength(0);
  });

  it('auto-dismisses closable toasts too', () => {
    const toastStore = ToastService();
    toastStore.warning({ title: 'Closable', closable: true });

    vi.advanceTimersByTime(TOAST_DURATION);

    expect(toastStore.toasts).toHaveLength(0);
  });

  it('times each toast from when it was queued', () => {
    const toastStore = ToastService();
    toastStore.info({ title: 'Early' });
    vi.advanceTimersByTime(TOAST_DURATION / 2);
    toastStore.info({ title: 'Late' });

    vi.advanceTimersByTime(TOAST_DURATION / 2);

    expect(toastStore.toasts.map((toast) => toast.title)).toEqual(['Late']);
  });

  it('$reset empties the queue and cancels pending timers', () => {
    const toastStore = ToastService();
    toastStore.info({ title: 'One' });
    toastStore.error({ title: 'Two' });

    toastStore.$reset();

    expect(toastStore.toasts).toEqual([]);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('$patch accepts a partial object or a mutating function', () => {
    const toastStore = ToastService();
    const toast = { id: 99, variant: 'info', title: 'Patched', text: '', closable: false };

    toastStore.$patch({ toasts: [toast] });
    expect(toastStore.toasts).toEqual([toast]);

    toastStore.$patch((state) => state.toasts.pop());
    expect(toastStore.toasts).toEqual([]);
  });

  it('lets consumers assign to toasts directly, and stays reactive', async () => {
    const toastStore = ToastService();
    const seen = [];
    const stop = watchEffect(() => seen.push(toastStore.toasts.length));

    toastStore.info({ title: 'One' });
    await nextTick();
    toastStore.toasts = [];
    await nextTick();
    stop();

    expect(seen).toEqual([0, 1, 0]);
  });

  it('methods work when destructured from the service', () => {
    const { info, remove } = ToastService();

    const id = info({ title: 'Destructured' });
    expect(ToastService().toasts).toHaveLength(1);

    remove(id);
    expect(ToastService().toasts).toHaveLength(0);
  });
});
