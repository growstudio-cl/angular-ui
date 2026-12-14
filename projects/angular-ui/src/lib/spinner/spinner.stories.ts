import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiSpinner } from './spinner';

const meta: Meta = {
  title: 'Alertas/Spinner',
  decorators: [moduleMetadata({ imports: [UiSpinner] })],
};
export default meta;

export const Tamanos: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center text-ink gap-6">
        <ui-spinner size="sm" />
        <ui-spinner />
        <ui-spinner size="lg" />
      </div>
    `,
  }),
};
