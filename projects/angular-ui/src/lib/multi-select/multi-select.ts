import { Component, computed, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

import { UiFieldError } from '../field-error/field-error';
import { UiErrorContext } from '../i18n/messages';
import { SelectBase, UiSelectOption } from '../select/select-base';

const MAX_LABELS = 2;

@Component({
  selector: 'ui-multi-select',
  imports: [UiFieldError],
  templateUrl: '../select/select.html',
})
export class UiMultiSelect extends SelectBase implements FormValueControl<string[]> {
  protected override readonly errorContext: UiErrorContext = 'list';
  readonly value = model<string[]>([]);
  readonly multiple = true;

  protected readonly triggerText = computed(() => {
    const labels = this.options()
      .filter((option) => this.value().includes(option.value))
      .map((option) => option.label);

    return labels.length > MAX_LABELS ? this.t.selectedCount(labels.length) : labels.join(', ');
  });

  protected isSelected(option: UiSelectOption): boolean {
    return this.value().includes(option.value);
  }

  protected choose(option: UiSelectOption): void {
    const next = this.isSelected(option)
      ? this.value().filter((value) => value !== option.value)
      : [...this.value(), option.value];

    this.value.set(next);
  }
}
