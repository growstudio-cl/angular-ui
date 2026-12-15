import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiTab, UiTabs } from './tabs';

const content = `
  <ng-template uiTab="profile" label="Profile"><p class="text-sm py-4">Your profile details.</p></ng-template>
  <ng-template uiTab="security" label="Security"><p class="text-sm py-4">Password and sessions.</p></ng-template>
  <ng-template uiTab="billing" label="Billing" [disabled]="true"><p class="text-sm py-4">Payments.</p></ng-template>
`;

const meta: Meta = {
  title: 'Components/Tabs',
  decorators: [moduleMetadata({ imports: [UiTabs, UiTab] })],
};
export default meta;

export const Line: StoryObj = {
  render: () => ({ template: `<ui-tabs class="w-96">${content}</ui-tabs>` }),
};

export const Pill: StoryObj = {
  render: () => ({ template: `<ui-tabs class="w-96" variant="pill">${content}</ui-tabs>` }),
};
