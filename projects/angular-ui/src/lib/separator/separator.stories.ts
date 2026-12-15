import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { UiSeparator } from './separator';

const meta: Meta = {
  title: 'Layout/Separator',
  decorators: [moduleMetadata({ imports: [UiSeparator, UiButton] })],
};
export default meta;

export const Horizontal: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-80 text-ink gap-4">
        <div>
          <h3 class="font-semibold text-sm">Angular UI</h3>
          <p class="text-[13px] text-subtle">Componentes para Angular y Tailwind.</p>
        </div>
        <ui-separator />
        <p class="text-[13px] text-muted">Santiago de Chile</p>
      </div>
    `,
  }),
};

export const Vertical: StoryObj = {
  render: () => ({
    template: `
      <nav class="flex items-center h-5 font-medium text-[13px] text-ink gap-4">
        <a href="#">Catálogo</a>
        <ui-separator orientation="vertical" />
        <a href="#">Pedidos</a>
        <ui-separator orientation="vertical" />
        <a href="#">Clientes</a>
      </nav>
    `,
  }),
};

export const ConTexto: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-80 gap-4">
        <ui-button>Ingresar</ui-button>
        <ui-separator label="o continúa con" />
        <ui-button variant="outline">Google</ui-button>
      </div>
    `,
  }),
};

export const Punteado: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-80 text-[13px] text-ink gap-3">
        <p class="flex justify-between"><span>Subtotal</span><span>$24.990</span></p>
        <p class="flex justify-between"><span>Envío</span><span>$3.990</span></p>
        <ui-separator variant="dashed" />
        <p class="flex justify-between font-semibold"><span>Total</span><span>$28.980</span></p>
      </div>
    `,
  }),
};
