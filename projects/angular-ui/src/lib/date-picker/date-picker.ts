import { Component, computed, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

import { UiCalendar } from '../calendar/calendar';
import { formatShort } from '../calendar/dates';
import { UiFieldError } from '../field-error/field-error';
import { DateField } from './date-field';

@Component({
  selector: 'ui-date-picker',
  imports: [UiCalendar, UiFieldError],
  templateUrl: './date-picker.html',
})
export class UiDatePicker extends DateField implements FormValueControl<string> {
  readonly value = model('');

  readonly start = computed(() => this.value());
  readonly end = () => '';
  protected readonly text = computed(() => formatShort(this.value(), this.t.locale));

  protected pick(iso: string): boolean {
    this.value.set(iso);
    return true;
  }
}
