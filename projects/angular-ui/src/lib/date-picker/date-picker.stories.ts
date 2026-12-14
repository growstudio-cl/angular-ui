import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { requiredField } from '../validations';
import { toIso } from '../calendar/dates';
import { UiDateRangePicker } from '../date-range-picker/date-range-picker';
import { UiDatePicker } from './date-picker';

const today = toIso(new Date());

@Component({
  selector: 'app-date-invalid-demo',
  imports: [UiDatePicker, FormField],
  template: `<ui-date-picker class="w-72" label="Fecha de reserva" [formField]="demoForm.date" />`,
})
class InvalidDemo {
  readonly model = signal({ date: '' });
  readonly demoForm = form(this.model, (path) => requiredField(path.date, 'Elige una fecha.'));
}

const meta: Meta = {
  title: 'Formularios/DatePicker',
  decorators: [moduleMetadata({ imports: [UiDatePicker, UiDateRangePicker, InvalidDemo] })],
};
export default meta;

const open: StoryObj['play'] = async ({ canvasElement }) => {
  canvasElement.querySelector<HTMLButtonElement>('button')?.click();
};

export const Basico: StoryObj = {
  render: () => ({ template: `<ui-date-picker class="w-72" label="Fecha de reserva" />` }),
  play: open,
};

export const DesdeHoy: StoryObj = {
  render: () => ({
    props: { today },
    template: `<ui-date-picker class="w-72" label="Fecha de entrega" hint="No se puede elegir un día pasado." [minDate]="today" />`,
  }),
  play: open,
};

export const Rango: StoryObj = {
  render: () => ({
    template: `<ui-date-range-picker class="w-72" label="Período del reporte" placeholder="Elige desde y hasta" />`,
  }),
  play: open,
};

export const Invalido: StoryObj = {
  render: () => ({ template: `<app-date-invalid-demo />` }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('button')?.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
  },
};
