import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { requiredField } from '../validations';
import { UiRadioGroup, UiRadioOption } from './radio-group';

const SHIPPING: UiRadioOption[] = [
  { value: 'standard', label: 'Envío normal' },
  { value: 'express', label: 'Envío rápido' },
  { value: 'pickup', label: 'Retiro en tienda' },
];

const PLANS: UiRadioOption[] = [
  { value: 'free', label: 'Gratis', description: 'Para probar, con un usuario.' },
  { value: 'pro', label: 'Profesional', description: 'Hasta 10 usuarios y reportes.' },
  { value: 'business', label: 'Empresa', description: 'No disponible en tu país.', disabled: true },
];

@Component({
  selector: 'app-radio-invalid-demo',
  imports: [UiRadioGroup, FormField],
  template: `<ui-radio-group label="Tipo de envío" [options]="options" [formField]="demoForm.shipping" />`,
})
class InvalidDemo {
  readonly options = SHIPPING;
  readonly model = signal({ shipping: '' });
  readonly demoForm = form(this.model, (path) => requiredField(path.shipping, 'Elige un tipo de envío.'));
}

const meta: Meta = {
  title: 'Formularios/RadioGroup',
  decorators: [moduleMetadata({ imports: [UiRadioGroup, InvalidDemo] })],
};
export default meta;

export const Basico: StoryObj = {
  render: () => ({
    props: { options: SHIPPING },
    template: `<ui-radio-group class="w-72" label="Tipo de envío" value="standard" [options]="options" />`,
  }),
};

export const Horizontal: StoryObj = {
  render: () => ({
    props: { options: SHIPPING },
    template: `<ui-radio-group label="Tipo de envío" orientation="horizontal" value="express" [options]="options" />`,
  }),
};

export const Tarjetas: StoryObj = {
  render: () => ({
    props: { options: PLANS },
    template: `<ui-radio-group class="w-80" label="Plan" variant="card" value="pro" [options]="options" />`,
  }),
};

export const Deshabilitado: StoryObj = {
  render: () => ({
    props: { options: SHIPPING },
    template: `<ui-radio-group class="w-72" label="Tipo de envío" value="standard" [disabled]="true" [options]="options" />`,
  }),
};

export const Invalido: StoryObj = {
  render: () => ({ template: `<app-radio-invalid-demo />` }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('input')?.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
  },
};
