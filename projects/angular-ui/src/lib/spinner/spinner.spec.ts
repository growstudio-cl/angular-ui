import { TestBed } from '@angular/core/testing';

import { UiSpinner } from './spinner';

describe('UiSpinner', () => {
  it('announces itself, unless the label is emptied', async () => {
    const fixture = TestBed.createComponent(UiSpinner);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.getAttribute('role')).toBe('status');
    expect(element.getAttribute('aria-label')).toBe('Cargando');

    fixture.componentRef.setInput('label', '');
    await fixture.whenStable();

    expect(element.hasAttribute('role')).toBe(false);
    expect(element.hasAttribute('aria-label')).toBe(false);
  });
});
