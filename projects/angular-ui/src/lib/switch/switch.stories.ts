import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiSwitch } from './switch';

const meta: Meta = {
  title: 'Formularios/Switch',
  decorators: [moduleMetadata({ imports: [UiSwitch] })],
};
export default meta;

export const Estados: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-6">
        <ui-switch label="Apagado" />
        <ui-switch label="Encendido" [checked]="true" />
        <ui-switch label="Deshabilitado" [disabled]="true" />
        <ui-switch label="Encendido y deshabilitado" [checked]="true" [disabled]="true" />
      </div>
    `,
  }),
};

export const Tamanos: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-6">
        <ui-switch size="sm" label='Pequeño "sm"' [checked]="true" />
        <ui-switch size="md" label='Normal "md"' [checked]="true" />
        <ui-switch size="lg" label='Grande "lg"' [checked]="true" />
      </div>
    `,
  }),
};

export const ConDescripcion: StoryObj = {
  render: () => ({
    template: `<ui-switch class="w-80" label="Modo de vacaciones" description="Pausa los pedidos mientras no estás." />`,
  }),
};

export const ListaDeAjustes: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 p-4 rounded-xl gap-4 border border-line bg-surface">
        <ui-switch labelPosition="start" label="Correos de pedidos" description="Un aviso por cada compra." [checked]="true" />
        <ui-switch labelPosition="start" label="Resumen semanal" description="Ventas y visitas, cada lunes." />
      </div>
    `,
  }),
};
