import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import type { Meta, StoryObj } from '@storybook/angular-vite';

import { emailField, passwordField } from '../validations';
import { UiInput } from './input';

@Component({
  selector: 'app-input-demo',
  imports: [UiInput, FormField],
  template: `
    <div class="flex flex-col w-80 gap-4">
      <ui-input label="Name" placeholder="Your name" [formField]="demoForm.name" />
      <ui-input label="Email" type="email" placeholder="you@email.com" [formField]="demoForm.email" />
      <ui-input label="Password" type="password" hint="8 or more characters." [formField]="demoForm.password">
        <a label-action href="#" class="text-[13px] text-ink underline underline-offset-4">Forgot it?</a>
      </ui-input>
    </div>
  `,
})
class Demo {
  readonly model = signal({ name: '', email: '', password: '' });
  readonly demoForm = form(this.model, (path) => {
    emailField(path.email);
    passwordField(path.password);
  });
}

const meta: Meta<Demo> = { title: 'Components/Input', component: Demo };
export default meta;

export const Basic: StoryObj<Demo> = {};

export const WithErrors: StoryObj<Demo> = {
  play: async ({ canvasElement }) => {
    canvasElement.querySelectorAll('input').forEach((input) => input.dispatchEvent(new FocusEvent('blur')));
  },
};

export const Disabled: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [UiInput] },
    template: `<ui-input class="w-80" label="Email" placeholder="you@email.com" [disabled]="true" />`,
  }),
};

export const Search: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [UiInput] },
    template: `<ui-input class="w-80" type="search" label="Search products" placeholder="Name or SKU" value="t-shirt" />`,
  }),
};

export const PrefixAndSuffix: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [UiInput] },
    template: `
      <div class="flex flex-col w-80 gap-4">
        <ui-input type="url" label="Website" prefix="https://" placeholder="mystore.com" />
        <ui-input label="Store address" suffix=".example.com" placeholder="mystore" />
      </div>
    `,
  }),
};

export const Counter: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [UiInput] },
    template: `<ui-input class="w-80" label="Product title" [maxLength]="60" value="Organic cotton T-shirt" />`,
  }),
};
