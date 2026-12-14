import { Component, computed, ElementRef, inject, input, model, output } from '@angular/core';
import { FormValueControl, ValidationError } from '@angular/forms/signals';

import { LABEL_CLASSES } from '../field-classes';
import { UiFieldError } from '../field-error/field-error';
import { UI_MESSAGES, validationText } from '../i18n/messages';

export interface UiRadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export type UiRadioVariant = 'default' | 'card';
export type UiRadioOrientation = 'vertical' | 'horizontal';

let nextId = 0;

@Component({
  selector: 'ui-radio-group',
  imports: [UiFieldError],
  templateUrl: './radio-group.html',
  host: {
    class: 'block',
    '(focusout)': 'onFocusOut($event)',
  },
})
export class UiRadioGroup implements FormValueControl<string> {
  protected readonly t = inject(UI_MESSAGES);
  readonly value = model('');
  readonly touched = input(false);
  readonly invalid = input(false);
  readonly disabled = input(false);
  readonly name = input('');
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly touch = output<void>();

  readonly label = input.required<string>();
  readonly options = input.required<readonly UiRadioOption[]>();
  readonly hint = input('');
  readonly variant = input<UiRadioVariant>('default');
  readonly orientation = input<UiRadioOrientation>('vertical');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly labelClasses = LABEL_CLASSES;
  protected readonly id = `ui-radio-${nextId++}`;
  protected readonly showError = computed(() => this.touched() && this.invalid());
  protected readonly errorMessage = computed(() => validationText(this.errors()[0], this.t));
  protected readonly describedBy = computed(() => {
    if (this.showError() && this.errorMessage()) return `${this.id}-error`;
    return this.hint() ? `${this.id}-hint` : null;
  });

  protected onFocusOut(event: FocusEvent): void {
    if (!this.host.nativeElement.contains(event.relatedTarget as Node | null)) {
      this.touch.emit();
    }
  }
}
