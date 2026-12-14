import { Component } from '@angular/core';
import { provideRouter } from '@angular/router';
import { applicationConfig, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiBreadcrumb } from './breadcrumb';

@Component({ template: '' })
class EmptyRoute {}

const short = [
  { label: 'Inicio', link: '/' },
  { label: 'Productos', link: '/productos' },
  { label: 'Polera de algodón' },
];

const long = [
  { label: 'Inicio', link: '/' },
  { label: 'Tiendas', link: '/tiendas' },
  { label: 'Mi tienda', link: '/tiendas/1' },
  { label: 'Productos', link: '/tiendas/1/productos' },
  { label: 'Editar polera' },
];

const meta: Meta = {
  title: 'Layout/Breadcrumb',
  decorators: [
    applicationConfig({ providers: [provideRouter([{ path: '**', component: EmptyRoute }])] }),
    moduleMetadata({ imports: [UiBreadcrumb] }),
  ],
};
export default meta;

export const Basico: StoryObj = {
  render: () => ({ props: { short }, template: `<ui-breadcrumb [items]="short" />` }),
};

export const ConIconoDeInicio: StoryObj = {
  render: () => ({ props: { short }, template: `<ui-breadcrumb [items]="short" [homeIcon]="true" />` }),
};

export const ConBarra: StoryObj = {
  render: () => ({ props: { short }, template: `<ui-breadcrumb [items]="short" separator="slash" />` }),
};

export const Colapsado: StoryObj = {
  render: () => ({
    props: { long },
    template: `<div class="w-[420px] h-56"><ui-breadcrumb [items]="long" [maxItems]="3" /></div>`,
  }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLButtonElement>('button')?.click();
  },
};
