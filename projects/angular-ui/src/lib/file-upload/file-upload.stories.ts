import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiFileUpload } from './file-upload';

const files = [new File(['x'.repeat(24000)], 'contract.pdf', { type: 'application/pdf' })];

const meta: Meta = {
  title: 'Components/File Upload',
  decorators: [moduleMetadata({ imports: [UiFileUpload] })],
};
export default meta;

export const Dropzone: StoryObj = {
  render: () => ({
    template: `<ui-file-upload class="w-96" label="Product images" hint="PNG or JPG, up to 5 MB" accept="image/*" [multiple]="true" />`,
  }),
};

export const WithFiles: StoryObj = {
  render: () => ({
    props: { files },
    template: `<ui-file-upload class="w-96" label="Documents" hint="PDF, up to 5 MB" accept=".pdf" [value]="files" />`,
  }),
};

export const Avatar: StoryObj = {
  render: () => ({ template: `<ui-file-upload variant="avatar" label="Profile photo" accept="image/*" fallback="S" />` }),
};

export const Disabled: StoryObj = {
  render: () => ({ template: `<ui-file-upload class="w-96" label="Documents" hint="PDF, up to 5 MB" [disabled]="true" />` }),
};
