import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form, FormField } from '@angular/forms/signals';

import { emailField, passwordField } from '../validations';
import { UiInput } from './input';

@Component({
  imports: [UiInput, FormField],
  template: `
    <ui-input label="Correo" type="email" [formField]="demoForm.email" />
    <ui-input label="Clave" type="password" hint="8 o más." [formField]="demoForm.password" />
    <ui-input label="Sitio" prefix="https://" suffix=".cl" />
  `,
})
class Host {
  readonly model = signal({ email: '', password: '' });
  readonly demoForm = form(this.model, (path) => {
    emailField(path.email);
    passwordField(path.password);
  });
}

describe('UiInput', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const [email, password, site] = [...element.querySelectorAll('input')];
    const settle = () => fixture.whenStable();
    return { element, email, password, site, settle, model: fixture.componentInstance.model };
  }

  it('keeps the input and the model in step', async () => {
    const { email, settle, model } = await setup();

    email.value = 'a@b.cl';
    email.dispatchEvent(new Event('input'));
    await settle();
    expect(model().email).toBe('a@b.cl');

    model.set({ email: 'c@d.cl', password: '' });
    await settle();
    expect(email.value).toBe('c@d.cl');
  });

  it('shows the error only after leaving the field and links it to the input', async () => {
    const { element, email, settle } = await setup();
    expect(element.textContent).not.toContain('Completa este campo.');

    email.dispatchEvent(new FocusEvent('blur'));
    await settle();

    expect(element.textContent).toContain('Completa este campo.');
    expect(email.getAttribute('aria-describedby')).toBe(`${email.id}-error`);
  });

  it('reveals and hides the password', async () => {
    const { element, password, settle } = await setup();
    const eye = element.querySelector<HTMLButtonElement>('[aria-label="Mostrar contraseña"]')!;
    expect(password.type).toBe('password');

    eye.click();
    await settle();

    expect(password.type).toBe('text');
    expect(eye.getAttribute('aria-label')).toBe('Ocultar contraseña');
  });

  it('adds no autocomplete unless asked, and shows prefix and suffix', async () => {
    const { element, site } = await setup();

    expect(site.hasAttribute('autocomplete')).toBe(false);
    expect(element.textContent).toContain('https://');
    expect(element.textContent).toContain('.cl');
  });
});
