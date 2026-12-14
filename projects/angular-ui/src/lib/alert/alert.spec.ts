import { TestBed } from '@angular/core/testing';

import { UiAlert } from './alert';

describe('UiAlert', () => {
  async function setup(inputs: Record<string, unknown>) {
    const fixture = TestBed.createComponent(UiAlert);
    for (const [name, value] of Object.entries({ title: 'Aviso', ...inputs })) fixture.componentRef.setInput(name, value);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('interrupts only for errors', async () => {
    expect((await setup({ variant: 'danger' })).getAttribute('role')).toBe('alert');
    expect((await setup({ variant: 'success' })).getAttribute('role')).toBe('status');
  });

  it('can be shown without icon, description or close button', async () => {
    const element = await setup({ icon: false });

    expect(element.querySelector('svg')).toBeNull();
    expect(element.querySelector('button')).toBeNull();
    expect(element.querySelectorAll('p').length).toBe(1);
  });
});
