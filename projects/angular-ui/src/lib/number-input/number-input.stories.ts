import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { numberField } from '../validations';
import { UiNumberInput } from './number-input';

@Component({
  selector: 'app-number-invalid-demo',
  imports: [UiNumberInput, FormField],
  template: `<ui-number-input class="w-72" label="Cupos" [formField]="demoForm.seats" />`,
})
class InvalidDemo {
  readonly model = signal<{ seats: number | null }>({ seats: 50 });
  readonly demoForm = form(this.model, (path) => numberField(path.seats, { min: 1, max: 20 }));
}

const meta: Meta = {
  title: 'Formularios/NumberInput',
  decorators: [moduleMetadata({ imports: [UiNumberInput, InvalidDemo] })],
};
export default meta;

export const Cantidad: StoryObj = {
  render: () => ({ template: `<ui-number-input class="w-72" label="Unidades" [value]="3" [stepper]="true" />` }),
};

export const Dinero: StoryObj = {
  render: () => ({
    template: `<ui-number-input class="w-72" label="Precio" prefix="$" suffix="CLP" [value]="129990" hint="Con IVA incluido." />`,
  }),
};

export const Decimales: StoryObj = {
  render: () => ({
    template: `<ui-number-input class="w-72" label="Peso" suffix="kg" [decimals]="2" [step]="0.5" [value]="1.5" [stepper]="true" />`,
  }),
};

export const Invalido: StoryObj = {
  render: () => ({ template: `<app-number-invalid-demo />` }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('input')?.dispatchEvent(new FocusEvent('blur'));
  },
};

export const Deshabilitado: StoryObj = {
  render: () => ({
    template: `<ui-number-input class="w-72" label="Precio" prefix="$" [value]="9990" [stepper]="true" [disabled]="true" />`,
  }),
};
