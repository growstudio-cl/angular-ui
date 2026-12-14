import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiBadge } from './badge';

const meta: Meta = {
  title: 'Datos/Badge',
  decorators: [moduleMetadata({ imports: [UiBadge] })],
};
export default meta;

export const Variantes: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-2">
        <ui-badge>Nuevo</ui-badge>
        <ui-badge variant="secondary">Borrador</ui-badge>
        <ui-badge variant="outline">Archivado</ui-badge>
        <ui-badge variant="success">Pagado</ui-badge>
        <ui-badge variant="warning">Pendiente</ui-badge>
        <ui-badge variant="danger">Rechazado</ui-badge>
      </div>
    `,
  }),
};

export const ConPunto: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-2">
        <ui-badge variant="success" [dot]="true">Publicada</ui-badge>
        <ui-badge variant="warning" [dot]="true">En revisión</ui-badge>
        <ui-badge variant="secondary" [dot]="true">Pausada</ui-badge>
      </div>
    `,
  }),
};

export const Tamanos: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-2">
        <ui-badge size="sm">size "sm"</ui-badge>
        <ui-badge size="md">size "md"</ui-badge>
      </div>
    `,
  }),
};
