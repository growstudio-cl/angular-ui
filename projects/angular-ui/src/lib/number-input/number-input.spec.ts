import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form, FormField, maxLength } from '@angular/forms/signals';

import { numberField } from '../validations';
import { UiInput } from '../input/input';
import { UiNumberInput } from './number-input';

@Component({
  imports: [UiNumberInput, UiInput, FormField],
  template: `
    <ui-number-input label="Precio" [stepper]="true" [formField]="demoForm.price" />
    <ui-number-input label="Peso" [decimals]="2" [formField]="demoForm.weight" />
    <ui-input label="Buscar" type="search" [formField]="demoForm.query" />
  `,
})
class Host {
  readonly model = signal<{ price: number | null; weight: number | null; query: string }>({
    price: null,
    weight: null,
    query: '',
  });
  readonly demoForm = form(this.model, (path) => {
    numberField(path.price, { min: 0, max: 2000 });
    maxLength(path.query, 20);
  });
}

describe('UiNumberInput and UiInput', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const [price, weight, query] = [...element.querySelectorAll('input')];
    const settle = () => fixture.whenStable();
    const type = async (input: HTMLInputElement, value: string) => {
      input.value = value;
      input.dispatchEvent(new Event('input'));
      await settle();
    };
    const press = async (label: string) => {
      element.querySelector<HTMLButtonElement>(`[aria-label="${label}"]`)!.click();
      await settle();
    };
    return { element, price, weight, query, settle, type, press, host: fixture.componentInstance, model: fixture.componentInstance.model };
  }

  it('groups thousands while typing and stores a number', async () => {
    const { price, type, model } = await setup();

    await type(price, '$1500abc');

    expect(price.value).toBe('1.500');
    expect(model().price).toBe(1500);
  });

  it('keeps the comma while typing decimals', async () => {
    const { weight, type, model } = await setup();

    await type(weight, '1,');
    expect(weight.value).toBe('1,');

    await type(weight, '1,25');
    expect(model().weight).toBe(1.25);
  });

  it('steps inside the limits taken from the form rules', async () => {
    const { price, type, press, model } = await setup();
    await type(price, '1999');

    await press('Sumar');
    await press('Sumar');

    expect(model().price).toBe(2000);
    expect(price.value).toBe('2.000');
  });

  it('clears a search and counts characters from the form rules', async () => {
    const { element, query, type, press, model } = await setup();

    await type(query, 'polera');
    expect(element.textContent).toContain('6/20');

    await press('Borrar búsqueda');
    expect(model().query).toBe('');
    expect(query.value).toBe('');
  });
});
