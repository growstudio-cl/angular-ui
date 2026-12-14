import { Component, signal } from '@angular/core';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiAvatar } from '../avatar/avatar';
import { UiButton } from '../button/button';
import { UI_DROPDOWN_MENU } from './dropdown-menu';

const icon = (path: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}" /></svg>`;

const USER = icon('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20a8 8 0 0 1 16 0');
const CARD = icon('M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18');
const TEAM = icon('M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18.5 14.5a6 6 0 0 1 3 5.5');
const EXIT = icon('M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9');

@Component({
  selector: 'app-menu-choices-demo',
  imports: [UI_DROPDOWN_MENU, UiButton],
  template: `
    <div class="flex items-center gap-3">
      <ui-dropdown-menu>
        <ui-button menu-trigger variant="outline">Columnas</ui-button>
        <ng-template uiMenuContent>
          <ui-menu-label>Mostrar</ui-menu-label>
          <button uiMenuCheckbox [(checked)]="email">Correo</button>
          <button uiMenuCheckbox [(checked)]="phone">Teléfono</button>
        </ng-template>
      </ui-dropdown-menu>

      <ui-dropdown-menu>
        <ui-button menu-trigger variant="outline">Ordenar</ui-button>
        <ng-template uiMenuContent>
          <ui-menu-label>Ordenar por</ui-menu-label>
          @for (option of options; track option) {
            <button uiMenuRadio [checked]="order() === option" (click)="order.set(option)">{{ option }}</button>
          }
        </ng-template>
      </ui-dropdown-menu>
    </div>
  `,
})
class ChoicesDemo {
  readonly email = signal(true);
  readonly phone = signal(false);
  readonly options = ['Más recientes', 'Nombre', 'Total'];
  readonly order = signal('Más recientes');
}

const meta: Meta = {
  title: 'Datos/DropdownMenu',
  decorators: [moduleMetadata({ imports: [UI_DROPDOWN_MENU, UiButton, UiAvatar, ChoicesDemo] })],
};
export default meta;

const open: StoryObj['play'] = async ({ canvasElement }) => {
  canvasElement.querySelector<HTMLButtonElement>('button')?.click();
};

export const Basico: StoryObj = {
  render: () => ({
    template: `
      <ui-dropdown-menu>
        <ui-button menu-trigger variant="outline">Mi cuenta</ui-button>
        <ng-template uiMenuContent>
          <ui-menu-label>Sergio Rojas</ui-menu-label>
          <button uiMenuItem>${USER} Perfil <span uiMenuShortcut>⇧⌘P</span></button>
          <button uiMenuItem>${CARD} Facturación <span uiMenuShortcut>⌘B</span></button>
          <button uiMenuItem disabled>${TEAM} Equipo</button>
          <ui-menu-separator />
          <button uiMenuItem uiMenuItemVariant="danger">${EXIT} Cerrar sesión</button>
        </ng-template>
      </ui-dropdown-menu>
    `,
  }),
  play: open,
};

export const CasillasYRadio: StoryObj = {
  render: () => ({ template: `<app-menu-choices-demo />` }),
  play: open,
};

export const Usuario: StoryObj = {
  render: () => ({
    template: `
      <ui-dropdown-menu align="end">
        <button menu-trigger type="button" class="flex rounded-full cursor-pointer" aria-label="Abrir menú de usuario">
          <ui-avatar size="sm" name="Sergio Rojas" src="https://i.pravatar.cc/150?img=12" />
        </button>
        <ng-template uiMenuContent>
          <ui-menu-label>sergio&#64;tienda.cl</ui-menu-label>
          <ui-menu-separator />
          <button uiMenuItem>${USER} Perfil</button>
          <button uiMenuItem>${EXIT} Salir</button>
        </ng-template>
      </ui-dropdown-menu>
    `,
  }),
  play: open,
};
