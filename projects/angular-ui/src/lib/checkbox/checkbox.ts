import { Component, computed, inject, input, model, output } from '@angular/core';
import { FormCheckboxControl, ValidationError } from '@angular/forms/signals';

import { UiFieldError } from '../field-error/field-error';
import { UI_MESSAGES, validationText } from '../i18n/messages';

let nextId = 0;

@Component({
  selector: 'ui-checkbox',
  imports: [UiFieldError],
  templateUrl: './checkbox.html',
  host: { class: 'block' },
})
export class UiCheckbox implements FormCheckboxControl {
  protected readonly t = inject(UI_MESSAGES);
  readonly checked = model(false);
  readonly touched = input(false);
  readonly invalid = input(false);
  readonly disabled = input(false);
  readonly name = input('');
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly touch = output<void>();

  readonly label = input.required<string>();
  readonly description = input('');
  readonly indeterminate = input(false);
  readonly hideLabel = input(false);

  protected readonly id = `ui-checkbox-${nextId++}`;
  protected readonly showError = computed(() => this.touched() && this.invalid());
  protected readonly errorMessage = computed(() => validationText(this.errors()[0], this.t, 'check'));
  protected readonly describedBy = computed(() => {
    if (this.showError() && this.errorMessage()) return `${this.id}-error`;
    return this.description() ? `${this.id}-description` : null;
  });
}
