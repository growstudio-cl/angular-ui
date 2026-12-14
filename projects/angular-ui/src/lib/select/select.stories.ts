import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { requiredField } from '../validations';
import { UiSelect, UiSelectOption } from './select';

const PLANS: UiSelectOption[] = [
  { value: 'free', label: 'Gratis' },
  { value: 'pro', label: 'Profesional' },
  { value: 'business', label: 'Empresa' },
];

const CITIES: UiSelectOption[] = [
  { value: 'santiago', label: 'Santiago', group: 'Chile' },
  { value: 'valparaiso', label: 'Valparaíso', group: 'Chile' },
  { value: 'concepcion', label: 'Concepción', group: 'Chile' },
  { value: 'lima', label: 'Lima', group: 'Perú' },
  { value: 'cusco', label: 'Cusco', group: 'Perú' },
];

const REGIONS: UiSelectOption[] = [
  'Arica y Parinacota', 'Tarapacá', 'Antofagasta', 'Atacama', 'Coquimbo', 'Valparaíso', 'Metropolitana',
  'O’Higgins', 'Maule', 'Ñuble', 'Biobío', 'La Araucanía', 'Los Ríos', 'Los Lagos', 'Aysén', 'Magallanes',
].map((name) => ({ value: name, label: name }));

const SOME_DISABLED: UiSelectOption[] = [
  { value: 'card', label: 'Tarjeta' },
  { value: 'transfer', label: 'Transferencia' },
  { value: 'cash', label: 'Efectivo (no disponible)', disabled: true },
];

@Component({
  selector: 'app-select-invalid-demo',
  imports: [UiSelect, FormField],
  template: `<ui-select class="w-72" label="Plan" [options]="plans" [formField]="demoForm.plan" />`,
})
class InvalidDemo {
  readonly plans = PLANS;
  readonly model = signal({ plan: '' });
  readonly demoForm = form(this.model, (path) => requiredField(path.plan, 'Elige un plan.'));
}

const meta: Meta = {
  title: 'Formularios/Select',
  decorators: [moduleMetadata({ imports: [UiSelect, InvalidDemo] })],
};
export default meta;

const open: StoryObj['play'] = async ({ canvasElement }) => {
  canvasElement.querySelector<HTMLButtonElement>('button')?.click();
};

export const Basico: StoryObj = {
  render: () => ({
    props: { plans: PLANS },
    template: `<ui-select class="w-72" label="Plan" placeholder="Selecciona un plan" [options]="plans" />`,
  }),
  play: open,
};

export const Grupos: StoryObj = {
  render: () => ({
    props: { cities: CITIES },
    template: `<ui-select class="w-72" label="Ciudad" placeholder="Selecciona una ciudad" [options]="cities" />`,
  }),
  play: open,
};

export const ConScroll: StoryObj = {
  render: () => ({
    props: { regions: REGIONS },
    template: `<ui-select class="w-72" label="Región" placeholder="Selecciona una región" [options]="regions" />`,
  }),
  play: open,
};

export const Tamanos: StoryObj = {
  render: () => ({
    props: { plans: PLANS },
    template: `
      <div class="flex items-end gap-3">
        <ui-select class="w-48" label="Pequeño" size="sm" placeholder='Elegir "sm"' [options]="plans" />
        <ui-select class="w-48" label="Normal" size="md" placeholder='Elegir "md"' [options]="plans" />
        <ui-select class="w-48" label="Grande" size="lg" placeholder='Elegir "lg"' [options]="plans" />
      </div>
    `,
  }),
};

export const Deshabilitado: StoryObj = {
  render: () => ({
    props: { plans: PLANS, payments: SOME_DISABLED },
    template: `
      <div class="flex items-start gap-3">
        <ui-select class="w-64" label="Medio de pago" [options]="payments" />
        <ui-select class="w-64" label="Plan" value="pro" [disabled]="true" [options]="plans" />
      </div>
    `,
  }),
  play: open,
};

export const ConAyuda: StoryObj = {
  render: () => ({
    props: { plans: PLANS },
    template: `<ui-select class="w-72" label="Plan" value="pro" hint="Puedes cambiarlo cuando quieras." [options]="plans" />`,
  }),
};

export const Invalido: StoryObj = {
  render: () => ({ template: `<app-select-invalid-demo />` }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('button')?.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
  },
};

export const ConBuscador: StoryObj = {
  render: () => ({
    props: { regions: REGIONS },
    template: `<ui-select class="w-72" label="Región" placeholder="Selecciona una región" searchPlaceholder="Buscar región..." [searchable]="true" [options]="regions" />`,
  }),
  play: open,
};
