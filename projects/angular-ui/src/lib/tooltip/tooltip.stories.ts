import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { UiTooltip } from './tooltip';

const meta: Meta = {
  title: 'Components/Tooltip',
  decorators: [moduleMetadata({ imports: [UiTooltip, UiButton] })],
};
export default meta;

export const Positions: StoryObj = {
  render: () => ({
    props: { positions: ['top', 'bottom', 'left', 'right'] },
    template: `
      <div class="flex items-center p-16 gap-3">
        @for (position of positions; track position) {
          <ui-button variant="outline" uiTooltip="Save changes" [uiTooltipPosition]="position">{{ position }}</ui-button>
        }
      </div>
    `,
  }),
};

export const IconOnly: StoryObj = {
  render: () => ({
    template: `
      <div class="p-16">
        <ui-button variant="outline" [iconOnly]="true" label="Delete" uiTooltip="Delete">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>
        </ui-button>
      </div>
    `,
  }),
};
