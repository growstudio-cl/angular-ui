import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form } from '@angular/forms/signals';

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
      email: demo.email().errors()[0]?.message,
      name: demo.name().errors()[0]?.message,
      site: demo.site().errors()[0]?.message,
      terms: demo.terms().errors()[0]?.message,
      days: demo.days().errors()[0]?.message,
      price: demo.price().errors()[0]?.message,
    });
    return { model, demo, messages };
  }

  it('asks for what is missing', () => {
    const { messages } = build();

    expect(messages()).toEqual({
      email: 'Escribe tu correo.',
      name: 'Escribe tu nombre.',
      site: undefined,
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
