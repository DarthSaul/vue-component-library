import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import CnbToast from '../CnbToast.vue';
import { ToastService } from '../ToastService.js';

describe('CnbToast', () => {
  let wrapper;

  beforeEach(() => {
    ToastService().$reset();
    // No plugins: the host needs neither Pinia nor provide/inject.
    wrapper = mount(CnbToast);
  });

  afterEach(() => {
    wrapper.unmount();
  });

  const region = () => document.body.querySelector('.cnb-toast');

  it('teleports a polite live region to body, present before any toast', () => {
    expect(region().parentElement).toBe(document.body);
    expect(region().getAttribute('role')).toBe('status');
    expect(region().getAttribute('aria-live')).toBe('polite');
    expect(region().children).toHaveLength(0);
  });

  it('renders toasts queued through the service', async () => {
    ToastService().warning({ title: 'Heads up', text: 'Check your input' });
    await nextTick();

    const item = region().querySelector('.cnb-toast__item--warning');
    expect(item.textContent).toContain('Heads up');
    expect(item.textContent).toContain('Check your input');
  });

  it('shows a close button only for closable toasts', async () => {
    ToastService().info({ title: 'Plain' });
    ToastService().info({ title: 'Closable', closable: true });
    await nextTick();

    const buttons = region().querySelectorAll('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0].getAttribute('type')).toBe('button');
    expect(buttons[0].getAttribute('aria-label')).toBe('Close notification');
  });

  it('removes the toast when its close button is clicked', async () => {
    ToastService().info({ title: 'Stays' });
    ToastService().info({ title: 'Goes', closable: true });
    await nextTick();

    region().querySelector('button').click();
    await nextTick();

    expect(ToastService().toasts.map((toast) => toast.title)).toEqual(['Stays']);
    expect(region().textContent).not.toContain('Goes');
  });
});
