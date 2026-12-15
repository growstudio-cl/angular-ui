import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiProgress } from './progress';

const meta: Meta = {
  title: 'Components/Progress',
  decorators: [moduleMetadata({ imports: [UiProgress] })],
};
export default meta;

export const Variants: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-5">
        <ui-progress label="Profile completed" [value]="65" [showLabel]="true" [showValue]="true" />
        <ui-progress variant="brand" label="Importing products" [value]="40" [showLabel]="true" [showValue]="true" />
        <ui-progress variant="success" label="Monthly goal" [value]="88" [showLabel]="true" [showValue]="true" />
        <ui-progress variant="warning" label="Storage" [value]="78" [showLabel]="true" [showValue]="true" />
        <ui-progress variant="danger" label="Shipping quota" [value]="96" [showLabel]="true" [showValue]="true" />
      </div>
    `,
  }),
};

export const Sizes: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-5">
        <ui-progress size="sm" label='size "sm"' [value]="30" [showLabel]="true" />
        <ui-progress size="md" label='size "md"' [value]="55" [showLabel]="true" />
        <ui-progress size="lg" label='size "lg"' [value]="80" [showLabel]="true" />
      </div>
    `,
  }),
};

export const Indeterminate: StoryObj = {
  render: () => ({
    template: `<ui-progress class="w-96" label="Syncing orders" [indeterminate]="true" [showLabel]="true" />`,
  }),
};
