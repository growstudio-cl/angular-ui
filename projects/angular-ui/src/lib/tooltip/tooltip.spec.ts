import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { UiTooltip } from './tooltip';

@Component({
  imports: [UiTooltip],
  template: `<button uiTooltip="Guardar cambios">Guardar</button>`,
})
class Host {}

describe('UiTooltip', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('exists only while shown and describes its button', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    const tooltip = () => document.querySelector('[role="tooltip"]');

    button.dispatchEvent(new MouseEvent('mouseenter'));
    expect(tooltip()).toBeNull();

    vi.advanceTimersByTime(200);
    expect(tooltip()?.textContent).toBe('Guardar cambios');
    expect(button.getAttribute('aria-describedby')).toBe(tooltip()!.id);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(tooltip()).toBeNull();
    expect(button.hasAttribute('aria-describedby')).toBe(false);
  });
});
