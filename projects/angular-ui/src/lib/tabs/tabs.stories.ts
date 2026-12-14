import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiTab, UiTabs } from './tabs';

const content = `
  <ng-template uiTab="profile" label="Perfil"><p class="text-sm py-4">Datos de tu perfil.</p></ng-template>
  <ng-template uiTab="security" label="Seguridad"><p class="text-sm py-4">Contraseña y accesos.</p></ng-template>
  <ng-template uiTab="billing" label="Facturación" [disabled]="true"><p class="text-sm py-4">Pagos.</p></ng-template>
`;

const meta: Meta = {
  title: 'Layout/Tabs',
  decorators: [moduleMetadata({ imports: [UiTabs, UiTab] })],
};
export default meta;

export const Linea: StoryObj = {
  render: () => ({ template: `<ui-tabs class="w-96">${content}</ui-tabs>` }),
};

export const Pastilla: StoryObj = {
  render: () => ({ template: `<ui-tabs class="w-96" variant="pill">${content}</ui-tabs>` }),
};
