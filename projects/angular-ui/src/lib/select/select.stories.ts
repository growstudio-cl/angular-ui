import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { requiredField } from '../validations';
import { UiSelect, UiSelectOption } from './select';

const PLANS: UiSelectOption[] = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { value: 'business', label: 'Business' },
];

const CITIES: UiSelectOption[] = [
  { value: 'new-york', label: 'New York', group: 'United States' },
  { value: 'chicago', label: 'Chicago', group: 'United States' },
  { value: 'san-francisco', label: 'San Francisco', group: 'United States' },
  { value: 'toronto', label: 'Toronto', group: 'Canada' },
  { value: 'vancouver', label: 'Vancouver', group: 'Canada' },
];

const REGIONS: UiSelectOption[] = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
  'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas',
].map((name) => ({ value: name, label: name }));

const SOME_DISABLED: UiSelectOption[] = [
  { value: 'card', label: 'Card' },
  { value: 'transfer', label: 'Bank transfer' },
  { value: 'cash', label: 'Cash (not available)', disabled: true },
];

@Component({
  selector: 'app-select-invalid-demo',
  imports: [UiSelect, FormField],
  template: `<ui-select class="w-72" label="Plan" [options]="plans" [formField]="demoForm.plan" />`,
})
class InvalidDemo {
  readonly plans = PLANS;
  readonly model = signal({ plan: '' });
  readonly demoForm = form(this.model, (path) => requiredField(path.plan, 'Pick a plan.'));
}

const meta: Meta = {
  title: 'Components/Select',
  decorators: [moduleMetadata({ imports: [UiSelect, InvalidDemo] })],
};
export default meta;

const open: StoryObj['play'] = async ({ canvasElement }) => {
  canvasElement.querySelector<HTMLButtonElement>('button')?.click();
};

export const Basic: StoryObj = {
  render: () => ({
    props: { plans: PLANS },
    template: `<ui-select class="w-72" label="Plan" placeholder="Select a plan" [options]="plans" />`,
  }),
  play: open,
};

export const Groups: StoryObj = {
  render: () => ({
    props: { cities: CITIES },
    template: `<ui-select class="w-72" label="City" placeholder="Select a city" [options]="cities" />`,
  }),
  play: open,
};

export const WithScroll: StoryObj = {
  render: () => ({
    props: { regions: REGIONS },
    template: `<ui-select class="w-72" label="State" placeholder="Select a state" [options]="regions" />`,
  }),
  play: open,
};

export const Sizes: StoryObj = {
  render: () => ({
    props: { plans: PLANS },
    template: `
      <div class="flex items-end gap-3">
        <ui-select class="w-48" label="Small" size="sm" placeholder='Choose "sm"' [options]="plans" />
        <ui-select class="w-48" label="Medium" size="md" placeholder='Choose "md"' [options]="plans" />
        <ui-select class="w-48" label="Large" size="lg" placeholder='Choose "lg"' [options]="plans" />
      </div>
    `,
  }),
};

export const Disabled: StoryObj = {
  render: () => ({
    props: { plans: PLANS, payments: SOME_DISABLED },
    template: `
      <div class="flex items-start gap-3">
        <ui-select class="w-64" label="Payment method" [options]="payments" />
        <ui-select class="w-64" label="Plan" value="pro" [disabled]="true" [options]="plans" />
      </div>
    `,
  }),
  play: open,
};

export const WithHint: StoryObj = {
  render: () => ({
    props: { plans: PLANS },
    template: `<ui-select class="w-72" label="Plan" value="pro" hint="You can change it at any time." [options]="plans" />`,
  }),
};

export const Invalid: StoryObj = {
  render: () => ({ template: `<app-select-invalid-demo />` }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('button')?.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
  },
};

export const WithSearch: StoryObj = {
  render: () => ({
    props: { regions: REGIONS },
    template: `<ui-select class="w-72" label="State" placeholder="Select a state" searchPlaceholder="Search states..." [searchable]="true" [options]="regions" />`,
  }),
  play: open,
};
