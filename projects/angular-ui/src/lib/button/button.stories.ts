import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiButton } from './button';

const meta: Meta = {
  title: 'Formularios/Button',
  decorators: [moduleMetadata({ imports: [UiButton] })],
};
export default meta;

export const Variantes: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-button>Primario</ui-button>
        <ui-button variant="outline">Secundario</ui-button>
        <ui-button variant="ghost">Fantasma</ui-button>
        <ui-button variant="danger">Peligro</ui-button>
        <ui-button variant="destructive">Destructivo</ui-button>
        <ui-button [disabled]="true">Deshabilitado</ui-button>
      </div>
    `,
  }),
};

export const Tamanos: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-button size="xs">Guardar "xs"</ui-button>
        <ui-button size="sm">Guardar "sm"</ui-button>
        <ui-button size="md">Guardar "md"</ui-button>
        <ui-button size="lg">Guardar "lg"</ui-button>
      </div>
    `,
  }),
};

export const Radius: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-button radius="none">Guardar "none"</ui-button>
        <ui-button radius="md">Guardar "md"</ui-button>
        <ui-button radius="xl">Guardar "xl"</ui-button>
        <ui-button radius="full">Guardar "full"</ui-button>
      </div>
    `,
  }),
};

export const ConIcono: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-button>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          Agregar
        </ui-button>
        <ui-button variant="outline">
          Continuar
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </ui-button>
        <ui-button variant="danger" radius="xl">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>
          Eliminar
        </ui-button>
      </div>
    `,
  }),
};

export const SoloIcono: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-button size="sm" [iconOnly]="true" label="Agregar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
        </ui-button>
        <ui-button variant="outline" [iconOnly]="true" label="Continuar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </ui-button>
        <ui-button variant="danger" size="lg" radius="xl" [iconOnly]="true" label="Eliminar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>
        </ui-button>
      </div>
    `,
  }),
};

export const Cargando: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-button [loading]="true">Guardando</ui-button>
        <ui-button variant="outline" [loading]="true">Cargando</ui-button>
        <ui-button variant="destructive" [loading]="true">Eliminando</ui-button>
        <ui-button [iconOnly]="true" [loading]="true" label="Guardando" />
      </div>
    `,
  }),
};
