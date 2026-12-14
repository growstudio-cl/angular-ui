import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiFileUpload } from './file-upload';

const files = [new File(['x'.repeat(24000)], 'contrato.pdf', { type: 'application/pdf' })];

const meta: Meta = {
  title: 'Formularios/FileUpload',
  decorators: [moduleMetadata({ imports: [UiFileUpload] })],
};
export default meta;

export const Zona: StoryObj = {
  render: () => ({
    template: `<ui-file-upload class="w-96" label="Imágenes del producto" hint="PNG o JPG, hasta 5 MB" accept="image/*" [multiple]="true" />`,
  }),
};

export const ConArchivos: StoryObj = {
  render: () => ({
    props: { files },
    template: `<ui-file-upload class="w-96" label="Documentos" hint="PDF, hasta 5 MB" accept=".pdf" [value]="files" />`,
  }),
};

export const Avatar: StoryObj = {
  render: () => ({ template: `<ui-file-upload variant="avatar" label="Foto de perfil" accept="image/*" fallback="S" />` }),
};

export const Deshabilitado: StoryObj = {
  render: () => ({ template: `<ui-file-upload class="w-96" label="Documentos" hint="PDF, hasta 5 MB" [disabled]="true" />` }),
};
