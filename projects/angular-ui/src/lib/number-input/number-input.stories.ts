import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { numberField } from '../validations';
import { UiNumberInput } from './number-input';

@Component({
  selector: 'app-number-invalid-demo',
  imports: [UiNumberInput, FormField],
  template: `<ui-number-input class="w-72" label="Seats" [formField]="demoForm.seats" />`,
})
class InvalidDemo {
  readonly model = signal<{ seats: number | null }>({ seats: 50 });
  readonly demoForm = form(this.model, (path) => numberField(path.seats, { min: 1, max: 20 }));
}

const meta: Meta = {
  title: 'Components/Number Input',
  decorators: [moduleMetadata({ imports: [UiNumberInput, InvalidDemo] })],
};
export default meta;

export const Quantity: StoryObj = {
  render: () => ({ template: `<ui-number-input class="w-72" label="Units" [value]="3" [stepper]="true" />` }),
};

export const Money: StoryObj = {
  render: () => ({
    template: `<ui-number-input class="w-72" label="Price" prefix="$" suffix="USD" [value]="129.99" [decimals]="2" hint="Tax included." />`,
  }),
};

export const Decimals: StoryObj = {
  render: () => ({
    template: `<ui-number-input class="w-72" label="Weight" suffix="kg" [decimals]="2" [step]="0.5" [value]="1.5" [stepper]="true" />`,
  }),
};

export const Invalid: StoryObj = {
  render: () => ({ template: `<app-number-invalid-demo />` }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('input')?.dispatchEvent(new FocusEvent('blur'));
  },
};

export const Disabled: StoryObj = {
  render: () => ({
    template: `<ui-number-input class="w-72" label="Price" prefix="$" [value]="99" [stepper]="true" [disabled]="true" />`,
  }),
};
