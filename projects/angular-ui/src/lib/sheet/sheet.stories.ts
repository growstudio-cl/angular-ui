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
    <ui-button (click)="open.set(true)">Editar producto</ui-button>
    <ui-sheet [(open)]="open" title="Editar producto" description="Los cambios se publican al guardar.">
      <ng-template uiSheetContent>
        <div class="flex flex-col py-1 gap-4">
          <ui-input label="Nombre" [formField]="demoForm.name" />
          <ui-select label="Categoría" [options]="categories" [formField]="demoForm.category" />
        </div>
      </ng-template>
      <ui-button sheet-footer variant="outline" (click)="open.set(false)">Cancelar</ui-button>
      <ui-button sheet-footer (click)="open.set(false)">Guardar cambios</ui-button>
    </ui-sheet>
  `,
})
class FormDemo {
  readonly open = signal(false);
  readonly categories = ['Ropa', 'Accesorios', 'Hogar'].map((name) => ({ value: name, label: name }));
  readonly model = signal({ name: 'Polera básica', category: 'Ropa' });
  readonly demoForm = form(this.model);
}

@Component({
  selector: 'app-sheet-drawer-demo',
  imports: [UiSheet, UiButton],
  template: `
    <ui-button variant="outline" (click)="open.set(true)">Abrir drawer</ui-button>
    <ui-sheet [(open)]="open" side="bottom" title="Compartir tienda" description="Arrastra hacia abajo para cerrar.">
      <p class="text-sm text-body">Cualquier persona con el enlace podrá ver tu catálogo.</p>
      <ui-button sheet-footer variant="outline" (click)="open.set(false)">Cancelar</ui-button>
      <ui-button sheet-footer (click)="open.set(false)">Copiar enlace</ui-button>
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
        <ui-button variant="outline" (click)="current.set(side)">Abrir "{{ side }}"</ui-button>
      }
    </div>
    @for (side of sides; track side) {
      <ui-sheet
        [side]="side"
        [open]="current() === side"
        [title]="'Panel ' + side"
        description="Se cierra con Escape, con la X o pulsando fuera."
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
  title: 'Alertas/Sheet',
  decorators: [moduleMetadata({ imports: [FormDemo, DrawerDemo, SidesDemo] })],
};
export default meta;

const open: StoryObj['play'] = async ({ canvasElement }) => {
  canvasElement.querySelector<HTMLButtonElement>('button')?.click();
};

export const ConFormulario: StoryObj = { render: () => ({ template: `<app-sheet-form-demo />` }), play: open };
export const Drawer: StoryObj = { render: () => ({ template: `<app-sheet-drawer-demo />` }), play: open };
export const Lados: StoryObj = { render: () => ({ template: `<app-sheet-sides-demo />` }) };
