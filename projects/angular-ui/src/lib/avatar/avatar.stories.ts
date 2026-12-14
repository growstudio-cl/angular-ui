import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiAvatar } from './avatar';
import { UiAvatarGroup } from './avatar-group';

const meta: Meta = {
  title: 'Datos/Avatar',
  decorators: [moduleMetadata({ imports: [UiAvatar, UiAvatarGroup] })],
};
export default meta;

export const Tamanos: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-avatar size="xs" name="Sergio Rojas" />
        <ui-avatar size="sm" name="Sergio Rojas" />
        <ui-avatar size="md" name="Sergio Rojas" />
        <ui-avatar size="lg" name="Sergio Rojas" />
        <ui-avatar size="xl" name="Sergio Rojas" />
      </div>
    `,
  }),
};

export const ImagenYForma: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-avatar size="lg" name="Sergio Rojas" src="https://i.pravatar.cc/150?img=12" />
        <ui-avatar size="lg" name="Diego Pérez" shape="square" src="https://i.pravatar.cc/150?img=11" />
        <ui-avatar size="lg" name="shadcn" src="https://github.com/shadcn.png" />
        <ui-avatar size="lg" name="Imagen Rota" src="no-existe.png" />
      </div>
    `,
  }),
};

export const Estado: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-4">
        <ui-avatar name="Sergio Rojas" status="online" />
        <ui-avatar name="Diego Pérez" status="busy" />
        <ui-avatar name="Sofía Muñoz" status="offline" />
      </div>
    `,
  }),
};

export const Grupo: StoryObj = {
  render: () => ({
    template: `
      <ui-avatar-group [extra]="5">
        <ui-avatar name="Sergio Rojas" />
        <ui-avatar name="Diego Pérez" />
        <ui-avatar name="Valentina Rojas" />
      </ui-avatar-group>
    `,
  }),
};
