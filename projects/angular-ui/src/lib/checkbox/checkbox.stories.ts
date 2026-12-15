import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { acceptedField } from '../validations';
import { UiCheckbox } from './checkbox';

@Component({
  selector: 'app-checkbox-invalid-demo',
  imports: [UiCheckbox, FormField],
  template: `<ui-checkbox label="I accept the terms and conditions" [formField]="demoForm.terms" />`,
})
class InvalidDemo {
  readonly model = signal({ terms: false });
  readonly demoForm = form(this.model, (path) => acceptedField(path.terms));
}

const meta: Meta = {
  title: 'Components/Checkbox',
  decorators: [moduleMetadata({ imports: [UiCheckbox, InvalidDemo] })],
};
export default meta;

export const States: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-6">
        <ui-checkbox label="Unchecked" />
        <ui-checkbox label="Checked" [checked]="true" />
        <ui-checkbox label="Indeterminate" [indeterminate]="true" />
        <ui-checkbox label="Disabled" [disabled]="true" />
        <ui-checkbox label="Checked and disabled" [checked]="true" [disabled]="true" />
      </div>
    `,
  }),
};

export const WithDescription: StoryObj = {
  render: () => ({
    template: `<ui-checkbox class="w-80" label="Get updates" description="We email you when there are important changes." [checked]="true" />`,
  }),
};

export const Invalid: StoryObj = {
  render: () => ({ template: `<app-checkbox-invalid-demo />` }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('input')?.dispatchEvent(new FocusEvent('blur'));
  },
};
