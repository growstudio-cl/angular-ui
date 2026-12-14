import { TestBed } from '@angular/core/testing';

import { UiFieldError } from './field-error';

describe('UiFieldError', () => {
  it('shows the message next to a decorative icon', async () => {
    const fixture = TestBed.createComponent(UiFieldError);
    fixture.componentRef.setInput('message', 'Ese correo no parece válido.');
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent?.trim()).toBe('Ese correo no parece válido.');
    expect(element.querySelector('svg')!.getAttribute('aria-hidden')).toBe('true');
  });
});
