import { Component, computed, inject, input, model, output, signal } from '@angular/core';
import { FormValueControl, ValidationError } from '@angular/forms/signals';

import { AFFIX_CLASSES, FIELD_CLASSES, GROUP_CLASSES, GROUP_INPUT_CLASSES, LABEL_CLASSES } from '../field-classes';
import { UiFieldError } from '../field-error/field-error';
import { UI_MESSAGES, validationText } from '../i18n/messages';

let nextId = 0;

@Component({
  selector: 'ui-input',
  imports: [UiFieldError],
  templateUrl: './input.html',
  host: { class: 'block' },
})
export class UiInput implements FormValueControl<string> {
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

  readonly type = input<'text' | 'email' | 'password' | 'tel' | 'url' | 'search'>('text');
  readonly prefix = input('');
  readonly suffix = input('');
  readonly maxLength = input<number | undefined>(undefined);
  protected readonly affixClasses = AFFIX_CLASSES;
  protected readonly grouped = computed(() => !!this.prefix() || !!this.suffix());
  readonly autocomplete = input('');

  protected readonly revealed = signal(false);
  protected readonly inputType = computed(() => (this.type() === 'password' && this.revealed() ? 'text' : this.type()));
  protected readonly wrapperClasses = computed(() => (this.grouped() ? `${GROUP_CLASSES} gap-1` : 'relative'));
  protected readonly inputClasses = computed(() => {
    if (this.grouped()) return GROUP_INPUT_CLASSES;

    const padding: Partial<Record<string, string>> = {
      password: ' pr-11',
      search: ' pl-9 pr-9 [&::-webkit-search-cancel-button]:appearance-none',
    };
    return `${FIELD_CLASSES} h-11${padding[this.type()] ?? ''}`;
  });
}
