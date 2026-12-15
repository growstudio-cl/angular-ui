import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { UI_COMMAND } from './command';

const meta: Meta = {
  title: 'Components/Command',
  decorators: [moduleMetadata({ imports: [UI_COMMAND, UiButton] })],
};
export default meta;

const icon = (path: string) =>
  `<svg command-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;

const DOC = icon('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" />');
const BOX = icon('<path d="M21 8 12 3 3 8v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8" />');
const PALETTE = icon('<circle cx="12" cy="12" r="9" /><circle cx="8" cy="10" r="1" /><circle cx="12" cy="7.5" r="1" /><circle cx="16" cy="10" r="1" /><path d="M12 21a2.5 2.5 0 0 1 0-5h2a3 3 0 0 0 3-3" />');
const CALENDAR = icon('<rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />');
const SMILE = icon('<circle cx="12" cy="12" r="9" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />');
const CALCULATOR = icon('<rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />');
const USER = icon('<circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" />');
const CARD = icon('<rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" />');

const docs = (onSelect: string) => `
  <ui-command-filters [options]="['Components', 'Guides']" />
  <ui-command-list>
    <ui-command-empty>No results found.</ui-command-empty>
    <ui-command-group heading="Suggested">
      <ui-command-item category="Guides" description="Components for Angular and Tailwind that live in your project." (selected)="${onSelect}">${DOC} Introduction</ui-command-item>
      <ui-command-item category="Guides" description="Copy your first component in a minute." (selected)="${onSelect}">${DOC} Quick start</ui-command-item>
      <ui-command-item category="Guides" description="Color palette, dark mode and theming with CSS variables." (selected)="${onSelect}">${PALETTE} Colors</ui-command-item>
    </ui-command-group>
    <ui-command-group heading="Components">
      <ui-command-item category="Components" description="Buttons in six variants, four sizes and with icons." (selected)="${onSelect}">${BOX} Button</ui-command-item>
      <ui-command-item category="Components" description="Modal windows for forms and confirmations." (selected)="${onSelect}">${BOX} Dialog</ui-command-item>
      <ui-command-item category="Components" description="Search and quick actions, like this menu." [keywords]="['palette', 'search']" (selected)="${onSelect}">${BOX} Command</ui-command-item>
      <ui-command-item category="Components" description="Sortable, searchable and paginated tables." [disabled]="true">${BOX} Data Table</ui-command-item>
    </ui-command-group>
  </ui-command-list>
  <ui-command-footer>
    <span command-footer-end>Angular · v0.4</span>
  </ui-command-footer>
`;

export const Dialog: StoryObj = {
  render: () => ({
    props: { open: false, chosen: '' },
    template: `
      <div class="flex flex-col items-center gap-3">
        <ui-button variant="outline" (click)="open = true">Search the docs</ui-button>
        <p class="text-[13px] text-subtle">
          Also with <kbd uiCommandKbd>⌘K</kbd> or <kbd uiCommandKbd>Ctrl K</kbd>. You chose: {{ chosen || '—' }}
        </p>
        <ui-command-dialog [(open)]="open" shortcut="k">
          <ui-command>
            <ui-command-input placeholder="What are you searching for?" />
            ${docs('chosen = $event; open = false')}
          </ui-command>
        </ui-command-dialog>
      </div>
    `,
  }),
};

export const Inline: StoryObj = {
  render: () => ({
    props: { chosen: '' },
    template: `
      <div class="flex flex-col w-[560px] gap-3">
        <ui-command>
          <ui-command-input placeholder="What are you searching for?" />
          ${docs('chosen = $event')}
        </ui-command>
        <p class="text-[13px] text-subtle">You chose: {{ chosen || '—' }}</p>
      </div>
    `,
  }),
};

export const Simple: StoryObj = {
  render: () => ({
    props: { chosen: '' },
    template: `
      <div class="flex flex-col w-96 gap-3">
        <ui-command>
          <ui-command-input placeholder="Type a command or search..." />
          <ui-command-list>
            <ui-command-empty>No results found.</ui-command-empty>
            <ui-command-group heading="Suggestions">
              <ui-command-item (selected)="chosen = $event">${CALENDAR} Calendar</ui-command-item>
              <ui-command-item [keywords]="['face', 'smile']" (selected)="chosen = $event">${SMILE} Search emoji</ui-command-item>
              <ui-command-item [disabled]="true">${CALCULATOR} Calculator</ui-command-item>
            </ui-command-group>
            <ui-command-separator />
            <ui-command-group heading="Settings">
              <ui-command-item (selected)="chosen = $event">${USER} Profile <span uiCommandShortcut>⌘P</span></ui-command-item>
              <ui-command-item (selected)="chosen = $event">${CARD} Billing <span uiCommandShortcut>⌘B</span></ui-command-item>
            </ui-command-group>
          </ui-command-list>
        </ui-command>
        <p class="text-[13px] text-subtle">You chose: {{ chosen || '—' }}</p>
      </div>
    `,
  }),
};
