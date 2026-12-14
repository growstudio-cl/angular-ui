import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiProgress } from './progress';

const meta: Meta = {
  title: 'Datos/Progress',
  decorators: [moduleMetadata({ imports: [UiProgress] })],
};
export default meta;

export const Variantes: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-5">
        <ui-progress label="Perfil completado" [value]="65" [showLabel]="true" [showValue]="true" />
        <ui-progress variant="brand" label="Importando productos" [value]="40" [showLabel]="true" [showValue]="true" />
        <ui-progress variant="success" label="Meta del mes" [value]="88" [showLabel]="true" [showValue]="true" />
        <ui-progress variant="warning" label="Almacenamiento" [value]="78" [showLabel]="true" [showValue]="true" />
        <ui-progress variant="danger" label="Cuota de envíos" [value]="96" [showLabel]="true" [showValue]="true" />
      </div>
    `,
  }),
};

export const Tamanos: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-5">
        <ui-progress size="sm" label='size "sm"' [value]="30" [showLabel]="true" />
        <ui-progress size="md" label='size "md"' [value]="55" [showLabel]="true" />
        <ui-progress size="lg" label='size "lg"' [value]="80" [showLabel]="true" />
      </div>
    `,
  }),
};

export const Indeterminada: StoryObj = {
  render: () => ({
    template: `<ui-progress class="w-96" label="Sincronizando pedidos" [indeterminate]="true" [showLabel]="true" />`,
  }),
};
