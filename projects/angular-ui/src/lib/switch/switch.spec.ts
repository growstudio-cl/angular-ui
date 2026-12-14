import { TestBed } from '@angular/core/testing';

import { UiSwitch } from './switch';

describe('UiSwitch', () => {
  async function setup(inputs: Record<string, unknown> = {}) {
    const fixture = TestBed.createComponent(UiSwitch);
    for (const [name, value] of Object.entries({ label: 'Avisos', ...inputs })) fixture.componentRef.setInput(name, value);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    return { fixture, element, control: element.querySelector('input')!, sw: fixture.componentInstance };
  }

  it('is a switch that toggles from its label', async () => {
    const { fixture, element, control, sw } = await setup();
    expect(control.getAttribute('role')).toBe('switch');

    element.querySelector('label')!.click();
    await fixture.whenStable();

    expect(sw.checked()).toBe(true);
  });

  it('does not change while disabled', async () => {
    const { control, sw } = await setup({ disabled: true });

    control.click();

    expect(sw.checked()).toBe(false);
  });

  it('has three sizes', async () => {
    const width = async (size: string) => (await setup({ size })).control.parentElement!.className;

    expect(await width('sm')).toContain('w-7');
    expect(await width('md')).toContain('w-9');
    expect(await width('lg')).toContain('w-11');
  });
});
