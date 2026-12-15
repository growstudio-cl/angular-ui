import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { UiInput } from '../input/input';
import { UiSelect } from '../select/select';
import { UiDialog, UiDialogContent } from './dialog';

@Component({
  selector: 'app-dialog-form-demo',
  imports: [UiDialog, UiDialogContent, UiButton, UiInput, UiSelect, FormField],
  template: `
    <ui-button (click)="open.set(true)">Edit profile</ui-button>
    <ui-dialog [(open)]="open" title="Edit profile" description="Changes show up in your account.">
      <ng-template uiDialogContent>
        <div class="flex flex-col py-1 gap-4">
          <ui-input label="Name" [formField]="demoForm.name" />
          <ui-select label="Country" [options]="countries" [formField]="demoForm.country" />
        </div>
      </ng-template>
      <ui-button dialog-footer variant="outline" (click)="open.set(false)">Cancel</ui-button>
      <ui-button dialog-footer (click)="open.set(false)">Save changes</ui-button>
    </ui-dialog>
  `,
})
class FormDemo {
  readonly open = signal(false);
  readonly countries = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Chile'].map((name) => ({ value: name, label: name }));
  readonly model = signal({ name: 'Sergio Rojas', country: 'Chile' });
  readonly demoForm = form(this.model);
}

@Component({
  selector: 'app-dialog-confirm-demo',
  imports: [UiDialog, UiButton],
  template: `
    <ui-button variant="danger" (click)="open.set(true)">Delete account</ui-button>
    <ui-dialog
      [(open)]="open"
      size="sm"
      [alert]="true"
      title="Delete your account?"
      description="Your data and stores will be deleted. This cannot be undone."
    >
      <ui-button dialog-footer variant="outline" (click)="open.set(false)">Cancel</ui-button>
      <ui-button dialog-footer variant="destructive" (click)="open.set(false)">Yes, delete</ui-button>
    </ui-dialog>
  `,
})
class ConfirmDemo {
  readonly open = signal(false);
}

@Component({
  selector: 'app-dialog-scroll-demo',
  imports: [UiDialog, UiButton],
  template: `
    <ui-button variant="outline" (click)="open.set(true)">View terms</ui-button>
    <ui-dialog [(open)]="open" title="Terms and conditions">
      @for (section of sections; track section) {
        <p class="text-sm text-body mb-4">
          {{ section }}. The service is provided under the published conditions. You can cancel at any time and your data is
          kept for thirty days.
        </p>
      }
      <ui-button dialog-footer (click)="open.set(false)">Got it</ui-button>
    </ui-dialog>
  `,
})
class ScrollDemo {
  readonly open = signal(false);
  readonly sections = Array.from({ length: 12 }, (_, index) => index + 1);
}

@Component({
  selector: 'app-dialog-sizes-demo',
  imports: [UiDialog, UiButton],
  template: `
    <div class="flex items-center gap-3">
      @for (size of sizes; track size) {
        <ui-button variant="outline" (click)="current.set(size)">Open "{{ size }}"</ui-button>
      }
    </div>
    @for (size of sizes; track size) {
      <ui-dialog
        [size]="size"
        [open]="current() === size"
        [title]="'Size ' + size"
        description="Close it with Escape, the X or by clicking outside."
        (openChange)="$event || current.set(null)"
      />
    }
  `,
})
class SizesDemo {
  readonly sizes = ['sm', 'md', 'lg', 'xl'] as const;
  readonly current = signal<'sm' | 'md' | 'lg' | 'xl' | null>(null);
}

const meta: Meta = {
  title: 'Components/Dialog',
  decorators: [moduleMetadata({ imports: [FormDemo, ConfirmDemo, ScrollDemo, SizesDemo] })],
};
export default meta;

const open: StoryObj['play'] = async ({ canvasElement }) => {
  canvasElement.querySelector<HTMLButtonElement>('button')?.click();
};

export const WithForm: StoryObj = { render: () => ({ template: `<app-dialog-form-demo />` }), play: open };
export const Confirmation: StoryObj = { render: () => ({ template: `<app-dialog-confirm-demo />` }), play: open };
export const WithScroll: StoryObj = { render: () => ({ template: `<app-dialog-scroll-demo />` }), play: open };
export const Sizes: StoryObj = { render: () => ({ template: `<app-dialog-sizes-demo />` }) };
