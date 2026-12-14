import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form } from '@angular/forms/signals';

import { UI_MESSAGES_ES, validationText } from './i18n/messages';
import { acceptedField, emailField, nameField, numberField, selectionField, urlField } from './validations';

describe('validations', () => {
  function build() {
    const model = signal({
      email: '',
      name: '',
      site: '',
      terms: false,
      days: [] as string[],
      price: null as number | null,
    });
    const demo = TestBed.runInInjectionContext(() =>
      form(model, (path) => {
        emailField(path.email);
        nameField(path.name);
        urlField(path.site);
        acceptedField(path.terms);
        selectionField(path.days);
        numberField(path.price, { min: 1, max: 10 });
      }),
    );
    const messages = () => ({
      email: validationText(demo.email().errors()[0], UI_MESSAGES_ES),
      name: validationText(demo.name().errors()[0], UI_MESSAGES_ES),
      site: validationText(demo.site().errors()[0], UI_MESSAGES_ES),
      terms: validationText(demo.terms().errors()[0], UI_MESSAGES_ES, 'check'),
      days: validationText(demo.days().errors()[0], UI_MESSAGES_ES, 'list'),
      price: validationText(demo.price().errors()[0], UI_MESSAGES_ES),
    });
    return { model, demo, messages };
  }

  it('asks for what is missing', () => {
    const { messages } = build();

    expect(messages()).toEqual({
      email: 'Completa este campo.',
      name: 'Completa este campo.',
      site: '',
      terms: 'Debes aceptar para continuar.',
      days: 'Elige al menos una opción.',
      price: 'Completa este campo.',
    });
  });

  it('explains wrong values', () => {
    const { model, messages } = build();

    model.set({ email: 'x', name: 'A', site: 'mitienda', terms: true, days: ['lu'], price: 99 });

    expect(messages().email).toBe('Ese correo no parece válido.');
    expect(messages().name).toBe('Escribe al menos 2 caracteres.');
    expect(messages().site).toContain('https://');
    expect(messages().price).toBe('El máximo es 10.');
  });

  it('accepts good values', () => {
    const { model, demo } = build();

    model.set({ email: 'a@b.cl', name: 'Ana', site: 'https://tienda.cl', terms: true, days: ['lu'], price: 5 });

    expect(demo().valid()).toBe(true);
  });
});
