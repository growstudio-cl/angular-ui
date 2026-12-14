import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form, FormField, maxLength } from '@angular/forms/signals';

import { requiredField } from '../validations';
import { UiTextarea } from './textarea';

@Component({
  imports: [UiTextarea, FormField],
  template: `<ui-textarea label="Mensaje" [formField]="demoForm.message" />`,
})
class Host {
  readonly model = signal({ message: '' });
  readonly demoForm = form(this.model, (path) => {
    requiredField(path.message, 'Escribe un mensaje.');
    maxLength(path.message, 100);
  });
}

describe('UiTextarea', () => {
  it('binds, counts characters and shows its error', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const textarea = element.querySelector('textarea')!;

    textarea.dispatchEvent(new FocusEvent('blur'));
    await fixture.whenStable();
    expect(element.textContent).toContain('Escribe un mensaje.');

    textarea.value = 'Hola';
    textarea.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(fixture.componentInstance.model().message).toBe('Hola');
    expect(element.textContent).toContain('4/100');
    expect(element.textContent).not.toContain('Escribe un mensaje.');
  });
});
