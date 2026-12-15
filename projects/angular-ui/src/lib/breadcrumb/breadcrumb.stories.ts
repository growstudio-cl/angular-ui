import { Component } from '@angular/core';
import { provideRouter } from '@angular/router';
import { applicationConfig, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiBreadcrumb } from './breadcrumb';

@Component({ template: '' })
class EmptyRoute {}

const short = [
  { label: 'Home', link: '/' },
  { label: 'Products', link: '/products' },
  { label: 'Cotton T-shirt' },
];

const long = [
  { label: 'Home', link: '/' },
  { label: 'Stores', link: '/stores' },
  { label: 'My store', link: '/stores/1' },
  { label: 'Products', link: '/stores/1/products' },
  { label: 'Edit T-shirt' },
];

const meta: Meta = {
  title: 'Components/Breadcrumb',
  decorators: [
    applicationConfig({ providers: [provideRouter([{ path: '**', component: EmptyRoute }])] }),
    moduleMetadata({ imports: [UiBreadcrumb] }),
  ],
};
export default meta;

export const Basic: StoryObj = {
  render: () => ({ props: { short }, template: `<ui-breadcrumb [items]="short" />` }),
};

export const WithHomeIcon: StoryObj = {
  render: () => ({ props: { short }, template: `<ui-breadcrumb [items]="short" [homeIcon]="true" />` }),
};

export const WithSlash: StoryObj = {
  render: () => ({ props: { short }, template: `<ui-breadcrumb [items]="short" separator="slash" />` }),
};

export const Collapsed: StoryObj = {
  render: () => ({
    props: { long },
    template: `<div class="w-[420px] h-56"><ui-breadcrumb [items]="long" [maxItems]="3" /></div>`,
  }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLButtonElement>('button')?.click();
  },
};
