import { mount } from '@vue/test-utils';
import { ToastService } from '@darthsaul/vue-component-library-ui';
import ToastTriggers from '../../docs/src/pages/Guide/Toast/ToastTriggers.vue';
import ToastQueueStatus from '../../docs/src/pages/Guide/Toast/ToastQueueStatus.vue';

// The consumer pattern: components import ToastService from the `ui` entry
// and are mounted with no plugins at all.
describe('toast consumers', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    ToastService().$reset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const clickButton = (wrapper, label) =>
    wrapper
      .findAll('button')
      .find((button) => button.text() === label)
      .trigger('click');

  it('queues a toast from a click handler', async () => {
    const wrapper = mount(ToastTriggers);

    await clickButton(wrapper, 'Info');

    expect(ToastService().toasts).toEqual([
      expect.objectContaining({
        variant: 'info',
        title: 'Toast Title',
        text: 'Toast message',
        closable: true,
      }),
    ]);
  });

  it('queues a toast from a handler that awaits first', async () => {
    const wrapper = mount(ToastTriggers);

    await clickButton(wrapper, 'Save, then toast');
    expect(ToastService().toasts).toHaveLength(0);

    await vi.advanceTimersByTimeAsync(800);

    expect(ToastService().toasts).toEqual([
      expect.objectContaining({ variant: 'success', title: 'Saved after await' }),
    ]);
  });

  it('two separate components share one queue', async () => {
    const triggers = mount(ToastTriggers);
    const status = mount(ToastQueueStatus);

    await clickButton(triggers, 'Warning');
    await clickButton(status, 'Toast from here');

    expect(ToastService().toasts.map((toast) => toast.variant)).toEqual(['warning', 'info']);
    expect(status.find('[data-test="queue-count"]').text()).toBe('2');
  });
});
