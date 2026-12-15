import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { UI_COMMAND } from './command';

const meta: Meta = {
  title: 'Datos/Command',
  decorators: [moduleMetadata({ imports: [UI_COMMAND, UiButton] })],
};
export default meta;

const icon = (path: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;

const CALENDAR = icon('<rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />');
const SMILE = icon('<circle cx="12" cy="12" r="9" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />');
const CALCULATOR = icon('<rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />');
const USER = icon('<circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" />');
const CARD = icon('<rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" />');
const GEAR = icon(
  '<circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />',
);

const list = (onSelect: string) => `
  <ui-command-list>
    <ui-command-empty>Sin resultados.</ui-command-empty>
    <ui-command-group heading="Sugerencias">
      <ui-command-item (selected)="${onSelect}">${CALENDAR} Calendario</ui-command-item>
      <ui-command-item [keywords]="['cara', 'sonrisa']" (selected)="${onSelect}">${SMILE} Buscar emoji</ui-command-item>
      <ui-command-item [disabled]="true">${CALCULATOR} Calculadora</ui-command-item>
    </ui-command-group>
    <ui-command-separator />
    <ui-command-group heading="Ajustes">
      <ui-command-item (selected)="${onSelect}">${USER} Perfil <span uiCommandShortcut>⌘P</span></ui-command-item>
      <ui-command-item (selected)="${onSelect}">${CARD} Facturación <span uiCommandShortcut>⌘B</span></ui-command-item>
      <ui-command-item (selected)="${onSelect}">${GEAR} Ajustes <span uiCommandShortcut>⌘S</span></ui-command-item>
    </ui-command-group>
  </ui-command-list>
`;

export const Basico: StoryObj = {
  render: () => ({
    props: { chosen: '' },
    template: `
      <div class="flex flex-col w-96 gap-3">
        <ui-command>
          <ui-command-input placeholder="Escribe un comando o busca..." />
          ${list('chosen = $event')}
        </ui-command>
        <p class="text-[13px] text-subtle">Elegiste: {{ chosen || '—' }}</p>
      </div>
    `,
  }),
};

export const Dialogo: StoryObj = {
  render: () => ({
    props: { open: false, chosen: '' },
    template: `
      <div class="flex flex-col items-center gap-3">
        <ui-button variant="outline" (click)="open = true">Abrir menú de comandos</ui-button>
        <p class="text-[13px] text-subtle">También con <kbd class="font-sans text-xs text-ink px-1.5 py-0.5 rounded-md border border-line bg-surface-muted">⌘K</kbd> o <kbd class="font-sans text-xs text-ink px-1.5 py-0.5 rounded-md border border-line bg-surface-muted">Ctrl K</kbd>. Elegiste: {{ chosen || '—' }}</p>
        <ui-command-dialog [(open)]="open" shortcut="k">
          <ui-command>
            <ui-command-input placeholder="Escribe un comando o busca..." />
            ${list('chosen = $event; open = false')}
          </ui-command>
        </ui-command-dialog>
      </div>
    `,
  }),
};
