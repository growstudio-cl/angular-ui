import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiBadge } from '../projects/angular-ui/src/lib/badge/badge';
import { UiButton } from '../projects/angular-ui/src/lib/button/button';
import { UiCard } from '../projects/angular-ui/src/lib/card/card';
import { UiCheckbox } from '../projects/angular-ui/src/lib/checkbox/checkbox';
import { UiInput } from '../projects/angular-ui/src/lib/input/input';
import { UiSwitch } from '../projects/angular-ui/src/lib/switch/switch';

const meta: Meta = {
  title: 'Fundamentos/Temas',
  decorators: [moduleMetadata({ imports: [UiBadge, UiButton, UiCard, UiCheckbox, UiInput, UiSwitch] })],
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
        ${card('Grow Studio')}
        <div style="--color-primary: var(--color-chart-4); --color-primary-hover: var(--color-info-ink); --color-brand: var(--color-chart-4)">
          ${card('Otra marca')}
        </div>
      </div>
    `,
  }),
};
