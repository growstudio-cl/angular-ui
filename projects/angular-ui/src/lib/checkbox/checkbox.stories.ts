import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { acceptedField } from '../validations';
import { UiCheckbox } from './checkbox';

@Component({
  selector: 'app-checkbox-invalid-demo',
  imports: [UiCheckbox, FormField],
  template: `<ui-checkbox label="Acepto los términos y condiciones" [formField]="demoForm.terms" />`,
})
class InvalidDemo {
  readonly model = signal({ terms: false });
  readonly demoForm = form(this.model, (path) => acceptedField(path.terms));
}

const meta: Meta = {
  title: 'Formularios/Checkbox',
  decorators: [moduleMetadata({ imports: [UiCheckbox, InvalidDemo] })],
};
export default meta;

export const Estados: StoryObj = {
  render: () => ({
    template: `
      <div class="flex items-center gap-6">
        <ui-checkbox label="Sin marcar" />
        <ui-checkbox label="Marcado" [checked]="true" />
        <ui-checkbox label="Parcial" [indeterminate]="true" />
        <ui-checkbox label="Deshabilitado" [disabled]="true" />
        <ui-checkbox label="Marcado y deshabilitado" [checked]="true" [disabled]="true" />
      </div>
    `,
  }),
};

export const ConDescripcion: StoryObj = {
  render: () => ({
    template: `<ui-checkbox class="w-80" label="Recibir novedades" description="Te avisamos por correo cuando haya cambios importantes." [checked]="true" />`,
  }),
};

export const Invalido: StoryObj = {
  render: () => ({ template: `<app-checkbox-invalid-demo />` }),
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('input')?.dispatchEvent(new FocusEvent('blur'));
  },
};
