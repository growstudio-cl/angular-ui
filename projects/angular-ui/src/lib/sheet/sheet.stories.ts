import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { UiInput } from '../input/input';
import { UiSelect } from '../select/select';
import { UiSheet, UiSheetContent, UiSheetSide } from './sheet';

@Component({
  selector: 'app-sheet-form-demo',
  imports: [UiSheet, UiSheetContent, UiButton, UiInput, UiSelect, FormField],
  template: `
    <ui-button (click)="open.set(true)">Edit product</ui-button>
    <ui-sheet [(open)]="open" title="Edit product" description="Changes are published when you save.">
      <ng-template uiSheetContent>
        <div class="flex flex-col py-1 gap-4">
          <ui-input label="Name" [formField]="demoForm.name" />
          <ui-select label="Category" [options]="categories" [formField]="demoForm.category" />
        </div>
      </ng-template>
      <ui-button sheet-footer variant="outline" (click)="open.set(false)">Cancel</ui-button>
      <ui-button sheet-footer (click)="open.set(false)">Save changes</ui-button>
    </ui-sheet>
  `,
})
class FormDemo {
  readonly open = signal(false);
  readonly categories = ['Clothing', 'Accessories', 'Home'].map((name) => ({ value: name, label: name }));
  readonly model = signal({ name: 'Basic T-shirt', category: 'Clothing' });
  readonly demoForm = form(this.model);
}

@Component({
  selector: 'app-sheet-drawer-demo',
  imports: [UiSheet, UiButton],
  template: `
    <ui-button variant="outline" (click)="open.set(true)">Open drawer</ui-button>
    <ui-sheet [(open)]="open" side="bottom" title="Share store" description="Drag down to close.">
      <p class="text-sm text-body">Anyone with the link can see your catalog.</p>
      <ui-button sheet-footer variant="outline" (click)="open.set(false)">Cancel</ui-button>
      <ui-button sheet-footer (click)="open.set(false)">Copy link</ui-button>
    </ui-sheet>
  `,
})
class DrawerDemo {
  readonly open = signal(false);
}

@Component({
  selector: 'app-sheet-sides-demo',
  imports: [UiSheet, UiButton],
  template: `
    <div class="flex items-center gap-3">
      @for (side of sides; track side) {
        <ui-button variant="outline" (click)="current.set(side)">Open "{{ side }}"</ui-button>
      }
    </div>
    @for (side of sides; track side) {
      <ui-sheet
        [side]="side"
        [open]="current() === side"
        [title]="'Panel ' + side"
        description="Close it with Escape, the X or by clicking outside."
        (openChange)="$event || current.set(null)"
      />
    }
  `,
})
class SidesDemo {
  readonly sides: UiSheetSide[] = ['left', 'right', 'top', 'bottom'];
  readonly current = signal<UiSheetSide | null>(null);
}

const meta: Meta = {
  title: 'Components/Sheet',
  decorators: [moduleMetadata({ imports: [FormDemo, DrawerDemo, SidesDemo] })],
};
export default meta;

const open: StoryObj['play'] = async ({ canvasElement }) => {
  canvasElement.querySelector<HTMLButtonElement>('button')?.click();
};

export const WithForm: StoryObj = { render: () => ({ template: `<app-sheet-form-demo />` }), play: open };
export const Drawer: StoryObj = { render: () => ({ template: `<app-sheet-drawer-demo />` }), play: open };
export const Sides: StoryObj = { render: () => ({ template: `<app-sheet-sides-demo />` }) };
