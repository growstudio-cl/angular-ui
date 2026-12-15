import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiBadge } from './badge';

const meta: Meta = {
  title: 'Components/Badge',
  decorators: [moduleMetadata({ imports: [UiBadge] })],
};
export default meta;

export const Variants: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-2">
        <ui-badge>New</ui-badge>
        <ui-badge variant="secondary">Draft</ui-badge>
        <ui-badge variant="outline">Archived</ui-badge>
        <ui-badge variant="success">Paid</ui-badge>
        <ui-badge variant="warning">Pending</ui-badge>
        <ui-badge variant="danger">Rejected</ui-badge>
      </div>
    `,
  }),
};

export const WithDot: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-2">
        <ui-badge variant="success" [dot]="true">Published</ui-badge>
        <ui-badge variant="warning" [dot]="true">In review</ui-badge>
        <ui-badge variant="secondary" [dot]="true">Paused</ui-badge>
      </div>
    `,
  }),
};

export const Sizes: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-2">
        <ui-badge size="sm">size "sm"</ui-badge>
        <ui-badge size="md">size "md"</ui-badge>
      </div>
    `,
  }),
};
