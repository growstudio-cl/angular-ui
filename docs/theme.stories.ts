import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiBadge } from '../projects/angular-ui/src/lib/badge/badge';
import { UiButton } from '../projects/angular-ui/src/lib/button/button';
import { UiCard } from '../projects/angular-ui/src/lib/card/card';
import { UiCheckbox } from '../projects/angular-ui/src/lib/checkbox/checkbox';
import { UiInput } from '../projects/angular-ui/src/lib/input/input';
import { UiSwitch } from '../projects/angular-ui/src/lib/switch/switch';

const meta: Meta = {
  title: 'Fundamentos/Temas',
  decorators: [
    moduleMetadata({ imports: [UiBadge, UiButton, UiCard, UiCheckbox, UiInput, UiSwitch] }),
  ],
};
export default meta;

const card = (title: string) => `
  <ui-card class="w-72" title="${title}" description="Los mismos componentes.">
    <div class="flex flex-col gap-4">
      <ui-input label="Correo" placeholder="nombre@tienda.cl" />
      <ui-checkbox label="Recordarme" [checked]="true" />
      <ui-switch label="Avisos" [checked]="true" />
      <div><ui-badge>Nuevo</ui-badge></div>
      <ui-button>Ingresar</ui-button>
    </div>
  </ui-card>
`;

export const OtraMarca: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-wrap items-start gap-4">
        ${card('Angular UI')}
        <div style="--color-primary: var(--color-chart-4); --color-primary-hover: var(--color-info-ink); --color-brand: var(--color-chart-4)">
          ${card('Otra marca')}
        </div>
      </div>
    `,
  }),
};

const loginCard = `
  <ui-card class="w-80" title="Inicia sesión" description="Usa el correo de tu cuenta.">
    <div class="flex flex-col gap-4">
      <ui-input label="Correo electrónico" type="email" placeholder="tu@correo.com" />
      <ui-input label="Contraseña" type="password">
        <a label-action href="#" class="text-[13px] text-ink underline underline-offset-4">¿La olvidaste?</a>
      </ui-input>
    </div>
    <div card-footer class="flex flex-col w-full gap-2">
      <ui-button>Iniciar sesión</ui-button>
      <ui-button variant="outline">
        <img src="google.svg" alt="" class="w-4 h-4" />
        Continuar con Google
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

export const ModoOscuro: StoryObj = {
  globals: { theme: 'light' },
  render: () => ({
    template: `
      <div class="flex flex-wrap items-start gap-6">
        ${panel('light', 'Claro')}
        ${panel('dark', 'Oscuro')}
      </div>
    `,
  }),
};
