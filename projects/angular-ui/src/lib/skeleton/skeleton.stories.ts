import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiCard } from '../card/card';
import { UiSkeleton } from './skeleton';

const meta: Meta = {
  title: 'Components/Skeleton',
  decorators: [moduleMetadata({ imports: [UiSkeleton, UiCard] })],
};
export default meta;

export const Shapes: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-72 gap-4">
        <ui-skeleton />
        <ui-skeleton shape="circle" />
        <ui-skeleton shape="block" />
      </div>
    `,
  }),
};

export const List: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-80 gap-4" aria-busy="true">
        @for (row of [1, 2, 3]; track row) {
          <div class="flex items-center gap-3">
            <ui-skeleton shape="circle" />
            <div class="flex flex-col flex-1 gap-2">
              <ui-skeleton class="max-w-40" />
              <ui-skeleton class="max-w-56" />
            </div>
          </div>
        }
      </div>
    `,
  }),
};

export const Card: StoryObj = {
  render: () => ({
    template: `
      <ui-card class="w-80">
        <div class="flex flex-col gap-3" aria-busy="true">
          <ui-skeleton shape="block" />
          <ui-skeleton />
          <ui-skeleton class="max-w-40" />
        </div>
      </ui-card>
    `,
  }),
};
