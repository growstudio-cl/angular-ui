import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { disabled, form, FormField } from '@angular/forms/signals';

import { acceptedField } from '../validations';
import { UiCheckbox } from './checkbox';

@Component({
  imports: [UiCheckbox, FormField],
  template: `<ui-checkbox label="Acepto" description="Lee las condiciones." [formField]="demoForm.terms" />`,
})
class Host {
  readonly locked = signal(false);
  readonly model = signal({ terms: false });
  readonly demoForm = form(this.model, (path) => {
    acceptedField(path.terms);
    disabled(path.terms, () => this.locked());
  });
}

describe('UiCheckbox', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const box = element.querySelector('input')!;
    return { fixture, element, box, host: fixture.componentInstance };
  }

  it('binds to the form and names itself through the label', async () => {
    const { fixture, element, box, host } = await setup();

    element.querySelector('label')!.click();
    await fixture.whenStable();

    expect(host.model().terms).toBe(true);
    expect(element.querySelector('label')!.getAttribute('for')).toBe(box.id);
  });

  it('shows the error after leaving it unchecked and respects disabled', async () => {
    const { fixture, element, box, host } = await setup();

    box.dispatchEvent(new FocusEvent('blur'));
    await fixture.whenStable();
    expect(element.textContent).toContain('Debes aceptar para continuar.');
    expect(box.getAttribute('aria-invalid')).toBe('true');

    host.locked.set(true);
    await fixture.whenStable();
    expect(box.disabled).toBe(true);
  });

  it('keeps the label for screen readers when it is hidden', async () => {
    const fixture = TestBed.createComponent(UiCheckbox);
    fixture.componentRef.setInput('label', 'Seleccionar fila');
    fixture.componentRef.setInput('hideLabel', true);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('label')!.textContent).toBe('Seleccionar fila');
    expect(element.querySelector('label')!.parentElement!.classList).toContain('sr-only');
  });
});
