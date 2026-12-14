import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { UiAlert } from './alert';

const meta: Meta = {
  title: 'Alertas/Alert',
  decorators: [moduleMetadata({ imports: [UiAlert, UiButton] })],
};
export default meta;

export const Variantes: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-[28rem] gap-3">
        <ui-alert title="Tu tienda está en modo de prueba" description="Los pagos todavía no son reales." />
        <ui-alert variant="info" title="Hay una versión nueva" description="Recarga la página para actualizar." />
        <ui-alert variant="success" title="Dominio conectado" />
        <ui-alert variant="warning" title="Tu plan vence pronto" description="Quedan 3 días." />
        <ui-alert variant="danger" title="No pudimos cobrar la suscripción" description="Revisa tu medio de pago." />
      </div>
    `,
  }),
};

export const ConAccionYCierre: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-[28rem] gap-3">
        <ui-alert variant="warning" title="Verifica tu correo" description="Te enviamos un enlace." [dismissible]="true">
          <ui-button alert-action size="xs">Reenviar</ui-button>
        </ui-alert>
        <ui-alert title="Sin icono" description="Solo texto." [icon]="false" />
      </div>
    `,
  }),
};
