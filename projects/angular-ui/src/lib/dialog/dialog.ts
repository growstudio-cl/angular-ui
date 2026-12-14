import { NgTemplateOutlet } from '@angular/common';
import { Component, contentChild, Directive, inject, input, TemplateRef } from '@angular/core';

import { ModalBase } from './modal-base';

export type UiDialogSize = 'sm' | 'md' | 'lg' | 'xl';

const SIZES: Record<UiDialogSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
};

const EXIT_MS = 150;

let nextId = 0;

@Directive({
  selector: 'ng-template[uiDialogContent]',
})
export class UiDialogContent {
  readonly template = inject(TemplateRef);
}

@Component({
  selector: 'ui-dialog',
  imports: [NgTemplateOutlet],
  templateUrl: './dialog.html',
  styleUrl: './dialog.css',
  host: { '[attr.title]': 'null' },
})
export class UiDialog extends ModalBase {
  readonly title = input.required<string>();
  readonly description = input('');
  readonly size = input<UiDialogSize>('md');
  readonly alert = input(false);

  protected readonly exitMs = EXIT_MS;
  protected readonly lazy = contentChild(UiDialogContent);
  protected readonly sizes = SIZES;
  protected readonly id = `ui-dialog-${nextId++}`;

  protected override closesOnBackdrop(): boolean {
    return !this.alert();
  }
}
