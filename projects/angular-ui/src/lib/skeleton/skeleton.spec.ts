import { TestBed } from '@angular/core/testing';

import { UiSkeleton } from './skeleton';

describe('UiSkeleton', () => {
  it('is hidden from screen readers and takes the chosen shape', async () => {
    const fixture = TestBed.createComponent(UiSkeleton);
    fixture.componentRef.setInput('shape', 'circle');
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.getAttribute('aria-hidden')).toBe('true');
    expect(element.className).toContain('rounded-full');
    expect(element.className).toContain('animate-pulse');
  });
});
