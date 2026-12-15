import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { UiAlert } from './alert';

const meta: Meta = {
  title: 'Components/Alert',
  decorators: [moduleMetadata({ imports: [UiAlert, UiButton] })],
};
export default meta;

export const Variants: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-[28rem] gap-3">
        <ui-alert title="Your store is in test mode" description="Payments are not real yet." />
        <ui-alert variant="info" title="A new version is available" description="Reload the page to update." />
        <ui-alert variant="success" title="Domain connected" />
        <ui-alert variant="warning" title="Your plan expires soon" description="3 days left." />
        <ui-alert variant="danger" title="We could not charge your subscription" description="Check your payment method." />
      </div>
    `,
  }),
};

export const WithActionAndDismiss: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-[28rem] gap-3">
        <ui-alert variant="warning" title="Verify your email" description="We sent you a link." [dismissible]="true">
          <ui-button alert-action size="xs">Resend</ui-button>
        </ui-alert>
        <ui-alert title="No icon" description="Text only." [icon]="false" />
      </div>
    `,
  }),
};
