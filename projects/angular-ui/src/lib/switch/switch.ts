import { Component, computed, inject, input, model, output } from '@angular/core';
import { FormCheckboxControl, ValidationError } from '@angular/forms/signals';

import { UiFieldError } from '../field-error/field-error';
import { UI_MESSAGES, validationText } from '../i18n/messages';

export type UiSwitchSize = 'sm' | 'md' | 'lg';
export type UiSwitchLabelPosition = 'start' | 'end';

const SIZES: Record<UiSwitchSize, { track: string; thumb: string }> = {
  sm: { track: 'w-7 h-4 mt-0.5', thumb: 'size-3 peer-checked:translate-x-3' },
  md: { track: 'w-9 h-5', thumb: 'size-4 peer-checked:translate-x-4' },
  lg: { track: 'w-11 h-6 -mt-0.5', thumb: 'size-5 peer-checked:translate-x-5' },
};

let nextId = 0;

@Component({
  selector: 'ui-switch',
  imports: [UiFieldError],
  templateUrl: './switch.html',
  host: { class: 'block' },
})
export class UiSwitch implements FormCheckboxControl {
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
  readonly size = input<UiSwitchSize>('md');
  readonly labelPosition = input<UiSwitchLabelPosition>('end');

  protected readonly id = `ui-switch-${nextId++}`;
  protected readonly sizes = computed(() => SIZES[this.size()]);
  protected readonly showError = computed(() => this.touched() && this.invalid());
  protected readonly errorMessage = computed(() => validationText(this.errors()[0], this.t, 'check'));
  protected readonly describedBy = computed(() => {
    if (this.showError() && this.errorMessage()) return `${this.id}-error`;
    return this.description() ? `${this.id}-description` : null;
  });
}
