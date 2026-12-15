import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiBadge } from '../projects/angular-ui/src/lib/badge/badge';
import { UiButton } from '../projects/angular-ui/src/lib/button/button';
import { UiCard } from '../projects/angular-ui/src/lib/card/card';
import { UiCheckbox } from '../projects/angular-ui/src/lib/checkbox/checkbox';
import { UiInput } from '../projects/angular-ui/src/lib/input/input';
import { UiSwitch } from '../projects/angular-ui/src/lib/switch/switch';

const meta: Meta = {
  title: 'Foundations/Themes',
  decorators: [
    moduleMetadata({ imports: [UiBadge, UiButton, UiCard, UiCheckbox, UiInput, UiSwitch] }),
  ],
};
export default meta;

const card = (title: string) => `
  <ui-card class="w-72" title="${title}" description="The same components.">
    <div class="flex flex-col gap-4">
      <ui-input label="Email" placeholder="name@store.com" />
      <ui-checkbox label="Remember me" [checked]="true" />
      <ui-switch label="Notifications" [checked]="true" />
      <div><ui-badge>New</ui-badge></div>
      <ui-button>Sign in</ui-button>
    </div>
  </ui-card>
`;

export const AnotherBrand: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-wrap items-start gap-4">
        ${card('Angular UI')}
        <div style="--color-primary: var(--color-chart-4); --color-primary-hover: var(--color-info-ink); --color-brand: var(--color-chart-4)">
          ${card('Another brand')}
        </div>
      </div>
    `,
  }),
};

const loginCard = `
  <ui-card class="w-80" title="Sign in" description="Use the email of your account.">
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
`;

const panel = (mode: 'light' | 'dark', title: string) => `
  <div class="flex flex-col p-6 rounded-2xl gap-4 border border-line bg-page" [class.dark]="${mode === 'dark'}">
    <p class="font-semibold text-sm text-ink">${title}</p>
    ${loginCard}
  </div>
`;

export const DarkMode: StoryObj = {
  globals: { theme: 'light' },
  render: () => ({
    template: `
      <div class="flex flex-wrap items-start gap-6">
        ${panel('light', 'Light')}
        ${panel('dark', 'Dark')}
      </div>
    `,
  }),
};
