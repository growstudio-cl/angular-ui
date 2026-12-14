import { TestBed } from '@angular/core/testing';

import { UiSeparator } from './separator';

async function setup(inputs: Record<string, unknown> = {}) {
  const fixture = TestBed.createComponent(UiSeparator);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('UiSeparator', () => {
  it('is a decorative horizontal line by default', async () => {
    const element = await setup();

    expect(element.classList).toContain('h-px');
    expect(element.getAttribute('aria-hidden')).toBe('true');
    expect(element.hasAttribute('role')).toBe(false);
  });

  it('announces itself when it separates content for real', async () => {
    const element = await setup({ orientation: 'vertical', decorative: false });

    expect(element.classList).toContain('w-px');
    expect(element.getAttribute('role')).toBe('separator');
    expect(element.getAttribute('aria-orientation')).toBe('vertical');
    expect(element.hasAttribute('aria-hidden')).toBe(false);
  });

  it('puts the label between two lines and keeps it readable', async () => {
    const element = await setup({ label: 'o continúa con' });

    expect(element.textContent?.trim()).toBe('o continúa con');
    expect(element.querySelectorAll('[aria-hidden="true"]')).toHaveLength(2);
    expect(element.hasAttribute('aria-hidden')).toBe(false);
  });

  it('can be dashed', async () => {
    const element = await setup({ variant: 'dashed' });

    expect(element.classList).toContain('border-dashed');
  });
});
