import { Component } from '@angular/core';
import { provideRouter } from '@angular/router';
import { applicationConfig, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiAvatar } from '../avatar/avatar';
import { UiHeader } from './header';

@Component({ template: '' })
class EmptyRoute {}

const links = [
  { label: 'Inicio', link: '/' },
  { label: 'Productos', link: '/productos' },
  { label: 'Pedidos', link: '/pedidos' },
];

const logo = '<img header-brand [src]="logo" alt="Angular UI" class="h-5" />';
const lightLogo = '<img header-brand src="brand/angular-ui-logo-white.svg" alt="Angular UI" class="h-5" />';
const avatar = '<ui-avatar header-actions size="sm" name="Sergio Rojas" />';

const meta: Meta = {
  title: 'Layout/Header',
  parameters: { layout: 'fullscreen' },
  decorators: [
    applicationConfig({ providers: [provideRouter([{ path: '**', component: EmptyRoute }])] }),
    moduleMetadata({ imports: [UiHeader, UiAvatar] }),
  ],
};
export default meta;

const story = (template: string): StoryObj => ({
  render: (_args, { globals }) => ({
    props: { links, logo: globals['theme'] === 'dark' ? 'brand/angular-ui-logo-white.svg' : 'brand/angular-ui-logo.svg' },
    template: `<div class="h-56 bg-surface-subtle">${template}</div>`,
  }),
});

export const Basico = story(`<ui-header>${logo}${avatar}</ui-header>`);
export const ConNavegacion = story(`<ui-header [links]="links">${logo}${avatar}</ui-header>`);
export const ConBotonLateral = story(`
  <ui-header [links]="links" [menuButton]="true">
    ${logo}
    ${avatar}
  </ui-header>
`);
export const Flotante = story(`<ui-header variant="floating" [links]="links">${logo}${avatar}</ui-header>`);
export const Oscuro = story(`<ui-header variant="dark" [links]="links">${lightLogo}${avatar}</ui-header>`);
