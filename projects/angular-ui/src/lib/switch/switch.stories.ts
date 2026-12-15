import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiSwitch } from './switch';

const meta: Meta = {
  title: 'Components/Switch',
  decorators: [moduleMetadata({ imports: [UiSwitch] })],
};
export default meta;

export const States: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-6">
        <ui-switch label="Off" />
        <ui-switch label="On" [checked]="true" />
        <ui-switch label="Disabled" [disabled]="true" />
        <ui-switch label="On and disabled" [checked]="true" [disabled]="true" />
      </div>
    `,
  }),
};

export const Sizes: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-6">
        <ui-switch size="sm" label='Small "sm"' [checked]="true" />
        <ui-switch size="md" label='Medium "md"' [checked]="true" />
        <ui-switch size="lg" label='Large "lg"' [checked]="true" />
      </div>
    `,
  }),
};

export const WithDescription: StoryObj = {
  render: () => ({
    template: `<ui-switch class="w-80" label="Vacation mode" description="Pause orders while you are away." />`,
  }),
};

export const SettingsList: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 p-4 rounded-xl gap-4 border border-line bg-surface">
        <ui-switch labelPosition="start" label="Order emails" description="One notice for each purchase." [checked]="true" />
        <ui-switch labelPosition="start" label="Weekly summary" description="Sales and visits, every Monday." />
      </div>
    `,
  }),
};
