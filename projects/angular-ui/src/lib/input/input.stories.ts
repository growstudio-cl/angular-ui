import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import type { Meta, StoryObj } from '@storybook/angular-vite';

import { emailField, passwordField } from '../validations';
import { UiInput } from './input';

@Component({
  selector: 'app-input-demo',
  imports: [UiInput, FormField],
  template: `
    <div class="flex flex-col w-80 gap-4">
      <ui-input label="Nombre" placeholder="Tu nombre" [formField]="demoForm.name" />
      <ui-input label="Correo electrónico" type="email" placeholder="tu@correo.com" [formField]="demoForm.email" />
      <ui-input label="Contraseña" type="password" hint="8 o más caracteres." [formField]="demoForm.password">
        <a label-action href="#" class="text-[13px] text-ink underline underline-offset-4">¿La olvidaste?</a>
      </ui-input>
    </div>
  `,
})
class Demo {
  readonly model = signal({ name: '', email: '', password: '' });
  readonly demoForm = form(this.model, (path) => {
    emailField(path.email);
    passwordField(path.password);
  });
}

const meta: Meta<Demo> = { title: 'Formularios/Input', component: Demo };
export default meta;

export const Basico: StoryObj<Demo> = {};

export const ConErrores: StoryObj<Demo> = {
  play: async ({ canvasElement }) => {
    canvasElement.querySelectorAll('input').forEach((input) => input.dispatchEvent(new FocusEvent('blur')));
  },
};

export const Deshabilitado: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [UiInput] },
    template: `<ui-input class="w-80" label="Correo electrónico" placeholder="tu@correo.com" [disabled]="true" />`,
  }),
};

export const Buscador: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [UiInput] },
    template: `<ui-input class="w-80" type="search" label="Buscar producto" placeholder="Nombre o código" value="polera" />`,
  }),
};

export const PrefijoYSufijo: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [UiInput] },
    template: `
      <div class="flex flex-col w-80 gap-4">
        <ui-input type="url" label="Sitio web" prefix="https://" placeholder="mitienda.cl" />
        <ui-input label="Dirección de la tienda" suffix=".growstudio.cl" placeholder="mitienda" />
      </div>
    `,
  }),
};

export const Contador: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [UiInput] },
    template: `<ui-input class="w-80" label="Título del producto" [maxLength]="60" value="Polera de algodón orgánico" />`,
  }),
};
