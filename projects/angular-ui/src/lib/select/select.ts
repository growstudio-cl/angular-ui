import { Component, computed, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

import { UiFieldError } from '../field-error/field-error';
import { SelectBase, UiSelectOption } from './select-base';

export type { UiSelectOption, UiSelectSize } from './select-base';

@Component({
  selector: 'ui-select',
  imports: [UiFieldError],
  templateUrl: './select.html',
})
export class UiSelect extends SelectBase implements FormValueControl<string> {
  readonly value = model('');
  readonly multiple = false;

  protected readonly triggerText = computed(
    () => this.options().find((option) => option.value === this.value())?.label ?? '',
  );

  protected isSelected(option: UiSelectOption): boolean {
    return option.value === this.value();
  }

  protected choose(option: UiSelectOption): void {
    this.value.set(option.value);
  }
}
