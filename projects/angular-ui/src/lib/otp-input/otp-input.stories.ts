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
      <ui-otp-input label="Verification code" hint="We sent it to sergio&#64;store.com" [formField]="codeForm.code" />
      <ui-button type="submit">Verify</ui-button>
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
      this.toast.success('Code verified');
    });
  }
}

const meta: Meta = {
  title: 'Components/OTP Input',
  decorators: [moduleMetadata({ imports: [UiOtpInput, FormDemo] })],
};
export default meta;

export const Basic: StoryObj = {
  render: () => ({ template: `<ui-otp-input label="Code" />` }),
};

export const InForm: StoryObj = {
  render: () => ({ template: `<app-otp-demo />` }),
};

export const Grouped: StoryObj = {
  render: () => ({ template: `<ui-otp-input label="Code" [groupSize]="3" value="482" />` }),
};

export const Alphanumeric: StoryObj = {
  render: () => ({ template: `<ui-otp-input label="Invite code" mode="alphanumeric" [length]="4" />` }),
};

export const Disabled: StoryObj = {
  render: () => ({ template: `<ui-otp-input label="Code" [disabled]="true" value="12" />` }),
};
