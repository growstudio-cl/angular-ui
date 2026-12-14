import { Component, inject, signal } from '@angular/core';
import { form, FormField, submit } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { codeField } from '../validations';
import { UiButton } from '../button/button';
import { ToastService } from '../toast/toast.service';
import { UiToaster } from '../toast/toaster';
import { UiOtpInput } from './otp-input';

@Component({
  selector: 'app-otp-demo',
  imports: [UiOtpInput, UiButton, UiToaster, FormField],
  template: `
    <form class="flex flex-col w-80 gap-4" novalidate (submit)="verify($event)">
      <ui-otp-input label="Código de verificación" hint="Te lo enviamos a sergio&#64;tienda.cl" [formField]="codeForm.code" />
      <ui-button type="submit">Verificar</ui-button>
    </form>
    <ui-toaster />
  `,
})
class FormDemo {
  private readonly toast = inject(ToastService);
  readonly model = signal({ code: '' });
  readonly codeForm = form(this.model, (path) => codeField(path.code));

  verify(event: Event): void {
    event.preventDefault();
    submit(this.codeForm, async () => {
      this.toast.success('Código verificado');
    });
  }
}

const meta: Meta = {
  title: 'Formularios/OtpInput',
  decorators: [moduleMetadata({ imports: [UiOtpInput, FormDemo] })],
};
export default meta;

export const Basico: StoryObj = {
  render: () => ({ template: `<ui-otp-input label="Código" />` }),
};

export const EnFormulario: StoryObj = {
  render: () => ({ template: `<app-otp-demo />` }),
};

export const Agrupado: StoryObj = {
  render: () => ({ template: `<ui-otp-input label="Código" [groupSize]="3" value="482" />` }),
};

export const Alfanumerico: StoryObj = {
  render: () => ({ template: `<ui-otp-input label="Código de invitación" mode="alphanumeric" [length]="4" />` }),
};

export const Deshabilitado: StoryObj = {
  render: () => ({ template: `<ui-otp-input label="Código" [disabled]="true" value="12" />` }),
};
