import { TestBed } from '@angular/core/testing';

import { UiProgress } from './progress';

describe('UiProgress', () => {
  async function setup(inputs: Record<string, unknown>) {
    const fixture = TestBed.createComponent(UiProgress);
    for (const [name, value] of Object.entries({ label: 'Carga', ...inputs })) fixture.componentRef.setInput(name, value);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const bar = element.querySelector('[role="progressbar"]')!;
    return { element, bar, fill: bar.firstElementChild as HTMLElement };
  }

  it('moves the fill with a transform relative to its maximum', async () => {
    const { bar, fill, element } = await setup({ value: 30, max: 60, showValue: true });

    expect(bar.getAttribute('aria-valuenow')).toBe('50');
    expect(fill.style.transform).toBe('translateX(-50%)');
    expect(element.textContent).toContain('50%');
  });

  it('gives no value while indeterminate', async () => {
    const { bar, fill } = await setup({ indeterminate: true });

    expect(bar.hasAttribute('aria-valuenow')).toBe(false);
    expect(fill.className).toContain('indeterminate');
  });

  it('survives a zero maximum', async () => {
    expect((await setup({ value: 5, max: 0 })).bar.getAttribute('aria-valuenow')).toBe('0');
  });
});
