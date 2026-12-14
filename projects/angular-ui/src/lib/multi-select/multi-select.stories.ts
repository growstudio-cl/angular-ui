import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { selectionField } from '../validations';
import { UiSelectOption } from '../select/select';
import { UiMultiSelect } from './multi-select';

const DAYS: UiSelectOption[] = [
  { value: 'mon', label: 'Lunes' },
  { value: 'tue', label: 'Martes' },
  { value: 'wed', label: 'Miércoles' },
  { value: 'thu', label: 'Jueves' },
  { value: 'fri', label: 'Viernes' },
  { value: 'sat', label: 'Sábado', disabled: true },
];

@Component({
  selector: 'app-multi-select-invalid-demo',
  imports: [UiMultiSelect, FormField],
  template: `<ui-multi-select class="w-72" label="Días de atención" [options]="days" [formField]="demoForm.days" />`,
})
class InvalidDemo {
  readonly days = DAYS;
  readonly model = signal<{ days: string[] }>({ days: [] });
  readonly demoForm = form(this.model, (path) => selectionField(path.days, 'Elige al menos un día.'));
}

const meta: Meta = {
  title: 'Formularios/MultiSelect',
  decorators: [moduleMetadata({ imports: [UiMultiSelect, InvalidDemo] })],
};
export default meta;

const open: StoryObj['play'] = async ({ canvasElement }) => {
  canvasElement.querySelector<HTMLButtonElement>('button')?.click();
};

export const Basico: StoryObj = {
  render: () => ({
    props: { days: DAYS, value: ['mon', 'wed'] },
    template: `<ui-multi-select class="w-72" label="Días de atención" placeholder="Selecciona los días" [value]="value" [options]="days" />`,
  }),
  play: open,
};

export const ConBuscador: StoryObj = {
  render: () => ({
    props: { days: DAYS, value: ['tue'] },
    template: `<ui-multi-select class="w-72" label="Días de atención" searchPlaceholder="Buscar día..." [searchable]="true" [value]="value" [options]="days" />`,
  }),
  play: open,
};

export const Resumido: StoryObj = {
  render: () => ({
    props: { days: DAYS, value: ['mon', 'tue', 'wed', 'thu'] },
    template: `<ui-multi-select class="w-72" label="Días de atención" [value]="value" [options]="days" />`,
  }),
};

export const Invalido: StoryObj = {
  render: () => ({ template: `<app-multi-select-invalid-demo />` }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('button')?.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
  },
};
