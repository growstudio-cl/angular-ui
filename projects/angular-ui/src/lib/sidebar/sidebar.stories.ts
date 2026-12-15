import { Component, input, signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { applicationConfig, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiAvatar } from '../avatar/avatar';
import { UiSidebar, UiSidebarSection } from './sidebar';

const HOME = 'M3 10.5 12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5';
const BOX = 'M21 8 12 3 3 8v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8';
const CART = 'M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 7H6M10 21h.01M18 21h.01';
const USERS = 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18.5 14.5a6 6 0 0 1 3 5.5';
const CHART = 'M4 20V10M10 20V4M16 20v-7M22 20H2';
const GEAR = 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1';

const sections: UiSidebarSection[] = [
  {
    label: 'Tienda',
    items: [
      { label: 'Inicio', icon: HOME, link: '/' },
      {
        label: 'Productos',
        icon: BOX,
        children: [
          { label: 'Catálogo', link: '/productos' },
          { label: 'Categorías', link: '/categorias' },
          { label: 'Inventario', link: '/inventario' },
        ],
      },
      { label: 'Pedidos', icon: CART, link: '/pedidos', badge: 12 },
      { label: 'Clientes', icon: USERS, link: '/clientes' },
    ],
  },
  {
    label: 'Administración',
    items: [
      { label: 'Reportes', icon: CHART, link: '/reportes' },
      { label: 'Configuración', icon: GEAR, link: '/configuracion' },
    ],
  },
];

@Component({ template: '' })
class EmptyRoute {}

@Component({
  selector: 'app-sidebar-demo',
  imports: [UiSidebar, UiAvatar],
  template: `
    <div class="flex h-dvh bg-surface-subtle">
      <ui-sidebar #sidebar [sections]="sections" [variant]="variantInput()" [collapsed]="collapsed()" (collapsedChange)="collapsed.set($event)">
        <img sidebar-brand [src]="variantInput() === 'dark' || darkMode() ? 'brand/angular-ui-logo-white.svg' : 'brand/angular-ui-logo.svg'" alt="Angular UI" class="h-5" />
        <img sidebar-mark src="brand/angular-ui-isotype.svg" alt="Angular UI" class="w-7 h-auto" />
        <div sidebar-footer class="flex items-center gap-3">
          <ui-avatar size="sm" name="Sergio Rojas" />
          <div class="min-w-0">
            <p class="font-semibold text-[13px] truncate">Sergio Rojas</p>
            <p class="text-xs opacity-60 truncate">sergio&#64;tienda.cl</p>
          </div>
        </div>
      </ui-sidebar>
      <div class="p-4">
        <button type="button" class="grid place-items-center size-9 text-ink rounded-lg transition-colors cursor-pointer hover:bg-surface-muted" aria-label="Alternar menú" (click)="sidebar.toggle()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 4h18v16H3zM9 4v16" />
          </svg>
        </button>
      </div>
    </div>
  `,
})
class Demo {
  readonly variantInput = input<'default' | 'dark'>('default', { alias: 'variant' });
  readonly darkMode = input(false);
  readonly sections = sections;
  readonly collapsed = signal(false);
}

const meta: Meta = {
  title: 'Layout/Sidebar',
  parameters: { layout: 'fullscreen' },
  decorators: [
    applicationConfig({ providers: [provideRouter([{ path: '**', component: EmptyRoute }])] }),
    moduleMetadata({ imports: [Demo] }),
  ],
};
export default meta;

const demo = (template: string): StoryObj['render'] => (_args, { globals }) => ({ props: { darkMode: globals['theme'] === 'dark' }, template });

export const Basico: StoryObj = { render: demo(`<app-sidebar-demo [darkMode]="darkMode" />`) };
export const Oscuro: StoryObj = { render: demo(`<app-sidebar-demo variant="dark" />`) };
export const Colapsado: StoryObj = {
  render: demo(`<app-sidebar-demo [darkMode]="darkMode" />`),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLButtonElement>('[aria-label="Alternar menú"]')?.click();
  },
};
