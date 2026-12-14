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
    <ui-button (click)="open.set(true)">Editar perfil</ui-button>
    <ui-dialog [(open)]="open" title="Editar perfil" description="Los cambios se ven en tu cuenta.">
      <ng-template uiDialogContent>
        <div class="flex flex-col py-1 gap-4">
          <ui-input label="Nombre" [formField]="demoForm.name" />
          <ui-select label="País" [options]="countries" [formField]="demoForm.country" />
        </div>
      </ng-template>
      <ui-button dialog-footer variant="outline" (click)="open.set(false)">Cancelar</ui-button>
      <ui-button dialog-footer (click)="open.set(false)">Guardar cambios</ui-button>
    </ui-dialog>
  `,
})
class FormDemo {
  readonly open = signal(false);
  readonly countries = ['Chile', 'Perú', 'Colombia', 'México', 'Argentina'].map((name) => ({ value: name, label: name }));
  readonly model = signal({ name: 'Sergio Rojas', country: 'Chile' });
  readonly demoForm = form(this.model);
}

@Component({
  selector: 'app-dialog-confirm-demo',
  imports: [UiDialog, UiButton],
  template: `
    <ui-button variant="danger" (click)="open.set(true)">Eliminar cuenta</ui-button>
    <ui-dialog
      [(open)]="open"
      size="sm"
      [alert]="true"
      title="¿Eliminar tu cuenta?"
      description="Se borrarán tus datos y tus tiendas. No se puede deshacer."
    >
      <ui-button dialog-footer variant="outline" (click)="open.set(false)">Cancelar</ui-button>
      <ui-button dialog-footer variant="destructive" (click)="open.set(false)">Sí, eliminar</ui-button>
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
    <ui-button variant="outline" (click)="open.set(true)">Ver términos</ui-button>
    <ui-dialog [(open)]="open" title="Términos y condiciones">
      @for (section of sections; track section) {
        <p class="text-sm text-body mb-4">
          {{ section }}. El servicio se presta según las condiciones publicadas. Puedes cancelar cuando quieras y tus datos
          se conservan durante treinta días.
        </p>
      }
      <ui-button dialog-footer (click)="open.set(false)">Entendido</ui-button>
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
        <ui-button variant="outline" (click)="current.set(size)">Abrir "{{ size }}"</ui-button>
      }
    </div>
    @for (size of sizes; track size) {
      <ui-dialog
        [size]="size"
        [open]="current() === size"
        [title]="'Tamaño ' + size"
        description="Se cierra con Escape, con la X o pulsando fuera."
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
  title: 'Alertas/Dialog',
  decorators: [moduleMetadata({ imports: [FormDemo, ConfirmDemo, ScrollDemo, SizesDemo] })],
};
export default meta;

const open: StoryObj['play'] = async ({ canvasElement }) => {
  canvasElement.querySelector<HTMLButtonElement>('button')?.click();
};

export const ConFormulario: StoryObj = { render: () => ({ template: `<app-dialog-form-demo />` }), play: open };
export const Confirmacion: StoryObj = { render: () => ({ template: `<app-dialog-confirm-demo />` }), play: open };
export const ConScroll: StoryObj = { render: () => ({ template: `<app-dialog-scroll-demo />` }), play: open };
export const Tamanos: StoryObj = { render: () => ({ template: `<app-dialog-sizes-demo />` }) };
