import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { UiSeparator } from './separator';

const meta: Meta = {
  title: 'Components/Separator',
  decorators: [moduleMetadata({ imports: [UiSeparator, UiButton] })],
};
export default meta;

export const Horizontal: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-80 text-ink gap-4">
        <div>
          <h3 class="font-semibold text-sm">Angular UI</h3>
          <p class="text-[13px] text-subtle">Components for Angular and Tailwind.</p>
        </div>
        <ui-separator />
        <p class="text-[13px] text-muted">Santiago, Chile</p>
      </div>
    `,
  }),
};

export const Vertical: StoryObj = {
  render: () => ({
    template: `
      <nav class="flex items-center h-5 font-medium text-[13px] text-ink gap-4">
        <a href="#">Catalog</a>
        <ui-separator orientation="vertical" />
        <a href="#">Orders</a>
        <ui-separator orientation="vertical" />
        <a href="#">Customers</a>
      </nav>
    `,
  }),
};

export const WithLabel: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-80 gap-4">
        <ui-button>Sign in</ui-button>
        <ui-separator label="or continue with" />
        <ui-button variant="outline">Google</ui-button>
      </div>
    `,
  }),
};

export const Dashed: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-80 text-[13px] text-ink gap-3">
        <p class="flex justify-between"><span>Subtotal</span><span>$24.99</span></p>
        <p class="flex justify-between"><span>Shipping</span><span>$3.99</span></p>
        <ui-separator variant="dashed" />
        <p class="flex justify-between font-semibold"><span>Total</span><span>$28.98</span></p>
      </div>
    `,
  }),
};
