import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiAvatar } from './avatar';
import { UiAvatarGroup } from './avatar-group';

const meta: Meta = {
  title: 'Components/Avatar',
  decorators: [moduleMetadata({ imports: [UiAvatar, UiAvatarGroup] })],
};
export default meta;

export const Sizes: StoryObj = {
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

export const ImageAndShape: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-3">
        <ui-avatar size="lg" name="Sergio Rojas" src="https://i.pravatar.cc/150?img=12" />
        <ui-avatar size="lg" name="Diego Perez" shape="square" src="https://i.pravatar.cc/150?img=11" />
        <ui-avatar size="lg" name="shadcn" src="https://github.com/shadcn.png" />
        <ui-avatar size="lg" name="Broken Image" src="missing.png" />
      </div>
    `,
  }),
};

export const Status: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-4">
        <ui-avatar name="Sergio Rojas" status="online" />
        <ui-avatar name="Diego Perez" status="busy" />
        <ui-avatar name="Sofia Munoz" status="offline" />
      </div>
    `,
  }),
};

export const Group: StoryObj = {
  render: () => ({
    template: `
      <ui-avatar-group [extra]="5">
        <ui-avatar name="Sergio Rojas" />
        <ui-avatar name="Diego Perez" />
        <ui-avatar name="Valentina Rojas" />
      </ui-avatar-group>
    `,
  }),
};
