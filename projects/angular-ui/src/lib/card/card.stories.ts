import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { UiInput } from '../input/input';
import { UiCard } from './card';

const meta: Meta = {
  title: 'Components/Card',
  decorators: [moduleMetadata({ imports: [UiCard, UiButton, UiInput] })],
};
export default meta;

export const Basic: StoryObj = {
  render: () => ({
    template: `
      <ui-card class="w-96" title="Sign in" description="Use the email of your account.">
        <div class="flex flex-col gap-4">
          <ui-input label="Email" type="email" placeholder="you@email.com" />
          <ui-input label="Password" type="password">
            <a label-action href="#" class="text-[13px] text-ink underline underline-offset-4">Forgot it?</a>
          </ui-input>
        </div>
        <div card-footer class="flex flex-col w-full gap-2">
          <ui-button>Sign in</ui-button>
          <ui-button variant="outline">
            <img src="google.svg" alt="" class="w-4 h-4" />
            Continue with Google
          </ui-button>
        </div>
      </ui-card>
    `,
  }),
};

export const WithImage: StoryObj = {
  render: () => ({
    template: `
      <ui-card class="w-80" title="Online store workshop" description="Thursday, December 18, 10:00 AM.">
        <div card-media class="h-36 bg-chart-4"></div>
        <ui-button card-footer size="sm">Save a spot</ui-button>
      </ui-card>
    `,
  }),
};

export const Variants: StoryObj = {
  render: () => ({
    props: { variants: ['default', 'elevated', 'muted', 'danger'] },
    template: `
      <div class="grid grid-cols-2 p-4 gap-4">
        @for (variant of variants; track variant) {
          <ui-card class="w-72" size="sm" [variant]="variant" [title]="'variant ' + variant" description="Example card.">
            <ui-button card-footer size="xs" variant="outline">See more</ui-button>
          </ui-card>
        }
      </div>
    `,
  }),
};

export const Sizes: StoryObj = {
  render: () => ({
    props: { sizes: ['sm', 'md', 'lg'] },
    template: `
      <div class="flex items-start p-4 gap-4">
        @for (size of sizes; track size) {
          <ui-card class="w-64" [size]="size" [title]="'size ' + size" description="Example card.">
            <p class="text-[13px] text-muted">Content.</p>
          </ui-card>
        }
      </div>
    `,
  }),
};
