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
  template: `<ui-date-picker class="w-72" label="Booking date" [formField]="demoForm.date" />`,
})
class InvalidDemo {
  readonly model = signal({ date: '' });
  readonly demoForm = form(this.model, (path) => requiredField(path.date, 'Pick a date.'));
}

const meta: Meta = {
  title: 'Components/Date Picker',
  decorators: [moduleMetadata({ imports: [UiDatePicker, UiDateRangePicker, InvalidDemo] })],
};
export default meta;

const open: StoryObj['play'] = async ({ canvasElement }) => {
  canvasElement.querySelector<HTMLButtonElement>('button')?.click();
};

export const Basic: StoryObj = {
  render: () => ({ template: `<ui-date-picker class="w-72" label="Booking date" />` }),
  play: open,
};

export const FromToday: StoryObj = {
  render: () => ({
    props: { today },
    template: `<ui-date-picker class="w-72" label="Delivery date" hint="Past days cannot be picked." [minDate]="today" />`,
  }),
  play: open,
};

export const Range: StoryObj = {
  render: () => ({
    template: `<ui-date-range-picker class="w-72" label="Report period" placeholder="Pick a start and end" />`,
  }),
  play: open,
};

export const Invalid: StoryObj = {
  render: () => ({ template: `<app-date-invalid-demo />` }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('button')?.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
  },
};
