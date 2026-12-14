import { Component, computed, inject, input, model, output } from '@angular/core';
import { FormValueControl, ValidationError } from '@angular/forms/signals';

import { FIELD_CLASSES, LABEL_CLASSES } from '../field-classes';
import { UiFieldError } from '../field-error/field-error';
import { UI_MESSAGES, validationText } from '../i18n/messages';

let nextId = 0;

@Component({
  selector: 'ui-textarea',
  imports: [UiFieldError],
  templateUrl: './textarea.html',
  host: { class: 'block' },
})
export class UiTextarea implements FormValueControl<string> {
  protected readonly t = inject(UI_MESSAGES);
  readonly value = model('');
  readonly touched = input(false);
  readonly invalid = input(false);
  readonly disabled = input(false);
  readonly name = input('');
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly touch = output<void>();

  readonly label = input.required<string>();
  readonly placeholder = input('');
  readonly hint = input('');

  protected readonly labelClasses = LABEL_CLASSES;
  protected readonly id = `ui-field-${nextId++}`;
  protected readonly showError = computed(() => this.touched() && this.invalid());
  protected readonly errorMessage = computed(() => validationText(this.errors()[0], this.t));
  protected readonly describedBy = computed(() => {
    if (this.showError() && this.errorMessage()) return `${this.id}-error`;
    return this.hint() ? `${this.id}-hint` : null;
  });

  readonly rows = input(3);
  readonly maxLength = input<number | undefined>(undefined);

  protected readonly textareaClasses = `${FIELD_CLASSES} min-h-24 py-3 resize-none`;
}
