import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { selectionField } from '../validations';
import { UiSelectOption } from '../select/select';
import { UiMultiSelect } from './multi-select';

const DAYS: UiSelectOption[] = [
  { value: 'mon', label: 'Monday' },
  { value: 'tue', label: 'Tuesday' },
  { value: 'wed', label: 'Wednesday' },
  { value: 'thu', label: 'Thursday' },
  { value: 'fri', label: 'Friday' },
  { value: 'sat', label: 'Saturday', disabled: true },
];

@Component({
  selector: 'app-multi-select-invalid-demo',
  imports: [UiMultiSelect, FormField],
  template: `<ui-multi-select class="w-72" label="Opening days" [options]="days" [formField]="demoForm.days" />`,
})
class InvalidDemo {
  readonly days = DAYS;
  readonly model = signal<{ days: string[] }>({ days: [] });
  readonly demoForm = form(this.model, (path) => selectionField(path.days, 'Pick at least one day.'));
}

const meta: Meta = {
  title: 'Components/Multi Select',
  decorators: [moduleMetadata({ imports: [UiMultiSelect, InvalidDemo] })],
};
export default meta;

const open: StoryObj['play'] = async ({ canvasElement }) => {
  canvasElement.querySelector<HTMLButtonElement>('button')?.click();
};

export const Basic: StoryObj = {
  render: () => ({
    props: { days: DAYS, value: ['mon', 'wed'] },
    template: `<ui-multi-select class="w-72" label="Opening days" placeholder="Select the days" [value]="value" [options]="days" />`,
  }),
  play: open,
};

export const WithSearch: StoryObj = {
  render: () => ({
    props: { days: DAYS, value: ['tue'] },
    template: `<ui-multi-select class="w-72" label="Opening days" searchPlaceholder="Search days..." [searchable]="true" [value]="value" [options]="days" />`,
  }),
  play: open,
};

export const Summarized: StoryObj = {
  render: () => ({
    props: { days: DAYS, value: ['mon', 'tue', 'wed', 'thu'] },
    template: `<ui-multi-select class="w-72" label="Opening days" [value]="value" [options]="days" />`,
  }),
};

export const Invalid: StoryObj = {
  render: () => ({ template: `<app-multi-select-invalid-demo />` }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('button')?.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
  },
};
