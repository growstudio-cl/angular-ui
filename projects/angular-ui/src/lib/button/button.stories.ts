import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiButton } from './button';

const meta: Meta = {
  title: 'Components/Button',
  decorators: [moduleMetadata({ imports: [UiButton] })],
};
export default meta;

export const Variants: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-button>Primary</ui-button>
        <ui-button variant="secondary">Secondary</ui-button>
        <ui-button variant="outline">Outline</ui-button>
        <ui-button variant="ghost">Ghost</ui-button>
        <ui-button variant="danger">Danger</ui-button>
        <ui-button variant="destructive">Destructive</ui-button>
        <ui-button [disabled]="true">Disabled</ui-button>
      </div>
    `,
  }),
};

export const Sizes: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-button size="xs">Save "xs"</ui-button>
        <ui-button size="sm">Save "sm"</ui-button>
        <ui-button size="md">Save "md"</ui-button>
        <ui-button size="lg">Save "lg"</ui-button>
      </div>
    `,
  }),
};

export const Radius: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-button radius="none">Save "none"</ui-button>
        <ui-button radius="md">Save "md"</ui-button>
        <ui-button radius="xl">Save "xl"</ui-button>
        <ui-button radius="full">Save "full"</ui-button>
      </div>
    `,
  }),
};

export const WithIcon: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-button>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          Add
        </ui-button>
        <ui-button variant="outline">
          Continue
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </ui-button>
        <ui-button variant="danger" radius="xl">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>
          Delete
        </ui-button>
      </div>
    `,
  }),
};

export const IconOnly: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-button size="sm" [iconOnly]="true" label="Add">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
        </ui-button>
        <ui-button variant="outline" [iconOnly]="true" label="Continue">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </ui-button>
        <ui-button variant="danger" size="lg" radius="xl" [iconOnly]="true" label="Delete">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>
        </ui-button>
      </div>
    `,
  }),
};

export const Loading: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-button [loading]="true">Saving</ui-button>
        <ui-button variant="outline" [loading]="true">Loading</ui-button>
        <ui-button variant="destructive" [loading]="true">Deleting</ui-button>
        <ui-button [iconOnly]="true" [loading]="true" label="Saving" />
      </div>
    `,
  }),
};
