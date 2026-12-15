import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { requiredField } from '../validations';
import { UiRadioGroup, UiRadioOption } from './radio-group';

const SHIPPING: UiRadioOption[] = [
  { value: 'standard', label: 'Standard shipping' },
  { value: 'express', label: 'Express shipping' },
  { value: 'pickup', label: 'Store pickup' },
];

const PLANS: UiRadioOption[] = [
  { value: 'free', label: 'Free', description: 'To try it out, with one user.' },
  { value: 'pro', label: 'Pro', description: 'Up to 10 users and reports.' },
  { value: 'business', label: 'Business', description: 'Not available in your country.', disabled: true },
];

@Component({
  selector: 'app-radio-invalid-demo',
  imports: [UiRadioGroup, FormField],
  template: `<ui-radio-group label="Shipping method" [options]="options" [formField]="demoForm.shipping" />`,
})
class InvalidDemo {
  readonly options = SHIPPING;
  readonly model = signal({ shipping: '' });
  readonly demoForm = form(this.model, (path) => requiredField(path.shipping, 'Pick a shipping method.'));
}

const meta: Meta = {
  title: 'Components/Radio Group',
  decorators: [moduleMetadata({ imports: [UiRadioGroup, InvalidDemo] })],
};
export default meta;

export const Basic: StoryObj = {
  render: () => ({
    props: { options: SHIPPING },
    template: `<ui-radio-group class="w-72" label="Shipping method" value="standard" [options]="options" />`,
  }),
};

export const Horizontal: StoryObj = {
  render: () => ({
    props: { options: SHIPPING },
    template: `<ui-radio-group label="Shipping method" orientation="horizontal" value="express" [options]="options" />`,
  }),
};

export const Cards: StoryObj = {
  render: () => ({
    props: { options: PLANS },
    template: `<ui-radio-group class="w-80" label="Plan" variant="card" value="pro" [options]="options" />`,
  }),
};

export const Disabled: StoryObj = {
  render: () => ({
    props: { options: SHIPPING },
    template: `<ui-radio-group class="w-72" label="Shipping method" value="standard" [disabled]="true" [options]="options" />`,
  }),
};

export const Invalid: StoryObj = {
  render: () => ({ template: `<app-radio-invalid-demo />` }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('input')?.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
  },
};
