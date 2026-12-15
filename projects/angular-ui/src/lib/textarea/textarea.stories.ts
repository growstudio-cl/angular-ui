import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import type { Meta, StoryObj } from '@storybook/angular-vite';

import { UiTextarea } from './textarea';

@Component({
  selector: 'app-textarea-demo',
  imports: [UiTextarea, FormField],
  template: `
    <div class="flex flex-col w-80 gap-4">
      <ui-textarea label="Message" placeholder="Tell us what you need" [formField]="demoForm.message" />
    </div>
  `,
})
class Demo {
  readonly model = signal({ message: '' });
  readonly demoForm = form(this.model);
}

const meta: Meta<Demo> = { title: 'Components/Textarea', component: Demo };
export default meta;

export const Basic: StoryObj<Demo> = {};
