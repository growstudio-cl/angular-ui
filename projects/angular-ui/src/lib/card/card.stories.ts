import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { UiInput } from '../input/input';
import { UiCard } from './card';

const meta: Meta = {
  title: 'Layout/Card',
  decorators: [moduleMetadata({ imports: [UiCard, UiButton, UiInput] })],
};
export default meta;

export const Basica: StoryObj = {
  render: () => ({
    template: `
      <ui-card class="w-96" title="Inicia sesión" description="Usa el correo de tu cuenta.">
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
    `,
  }),
};

export const ConImagen: StoryObj = {
  render: () => ({
    template: `
      <ui-card class="w-80" title="Taller de tiendas online" description="Jueves 18 de diciembre, 10:00.">
        <div card-media class="h-36 bg-chart-4"></div>
        <ui-button card-footer size="sm">Reservar cupo</ui-button>
      </ui-card>
    `,
  }),
};

export const Variantes: StoryObj = {
  render: () => ({
    props: { variants: ['default', 'elevated', 'muted', 'danger'] },
    template: `
      <div class="grid grid-cols-2 p-4 gap-4">
        @for (variant of variants; track variant) {
          <ui-card class="w-72" size="sm" [variant]="variant" [title]="'variant ' + variant" description="Ejemplo de tarjeta.">
            <ui-button card-footer size="xs" variant="outline">Ver más</ui-button>
          </ui-card>
        }
      </div>
    `,
  }),
};

export const Tamanos: StoryObj = {
  render: () => ({
    props: { sizes: ['sm', 'md', 'lg'] },
    template: `
      <div class="flex items-start p-4 gap-4">
        @for (size of sizes; track size) {
          <ui-card class="w-64" [size]="size" [title]="'size ' + size" description="Ejemplo de tarjeta.">
            <p class="text-[13px] text-muted">Contenido.</p>
          </ui-card>
        }
      </div>
    `,
  }),
};
