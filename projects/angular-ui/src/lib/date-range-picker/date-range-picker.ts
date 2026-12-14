import { Component, computed, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

import { UiCalendar } from '../calendar/calendar';
import { formatShort } from '../calendar/dates';
import { DateField } from '../date-picker/date-field';
import { UiFieldError } from '../field-error/field-error';

export interface UiDateRange {
  from: string;
  to: string;
}

@Component({
  selector: 'ui-date-range-picker',
  imports: [UiCalendar, UiFieldError],
  templateUrl: '../date-picker/date-picker.html',
})
export class UiDateRangePicker extends DateField implements FormValueControl<UiDateRange> {
  readonly value = model<UiDateRange>({ from: '', to: '' });

  readonly start = computed(() => this.value().from);
  readonly end = computed(() => this.value().to);
  protected readonly text = computed(() => {
    const { from, to } = this.value();
    if (!from) return '';
    return to ? `${formatShort(from, this.t.locale)} – ${formatShort(to, this.t.locale)}` : `${formatShort(from, this.t.locale)} – …`;
  });

  protected pick(iso: string): boolean {
    const { from, to } = this.value();

    if (!from || to) {
      this.value.set({ from: iso, to: '' });
      return false;
    }

    this.value.set(iso < from ? { from: iso, to: from } : { from, to: iso });
    return true;
  }
}
