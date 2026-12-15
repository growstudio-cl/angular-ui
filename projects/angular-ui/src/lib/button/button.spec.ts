import { TestBed } from '@angular/core/testing';

import { UiButton } from './button';

describe('UiButton', () => {
  it('blocks clicks and shows a spinner while loading', () => {
    const fixture = TestBed.createComponent(UiButton);
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;

    expect(button.disabled).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.querySelector('ui-spinner')).not.toBeNull();
    expect(button.className).not.toContain('disabled:bg-disabled');
  });

  it('paints the secondary variant gray', () => {
    const fixture = TestBed.createComponent(UiButton);
    fixture.componentRef.setInput('variant', 'secondary');
    fixture.detectChanges();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;

    expect(button.className).toContain('bg-surface-strong');
    expect(button.className).toContain('text-ink');
  });
});
