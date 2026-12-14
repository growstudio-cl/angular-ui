import { afterNextRender, Component, computed, ElementRef, inject, Injector, input, linkedSignal, output } from '@angular/core';

import { UI_MESSAGES } from '../i18n/messages';
import { addDays, addMonths, formatLong, formatMonth, fromIso, toIso } from './dates';

@Component({
  selector: 'ui-calendar',
  templateUrl: './calendar.html',
  host: { class: 'block w-[252px]' },
})
export class UiCalendar {
  protected readonly t = inject(UI_MESSAGES);
  readonly selected = input('');
  readonly rangeEnd = input('');
  readonly minDate = input('');
  readonly maxDate = input('');
  readonly picked = output<string>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  protected readonly weekdays = this.t.weekdays;
  protected readonly today = toIso(new Date());
  protected readonly focused = linkedSignal(() => this.clamp(this.rangeEnd() || this.selected() || toIso(new Date())));
  protected readonly title = computed(() => formatMonth(this.focused(), this.t.locale));

  protected readonly days = computed(() => {
    const month = this.focused().slice(0, 7);
    const first = `${month}-01`;
    const start = addDays(first, -((fromIso(first).getDay() + 6) % 7));
    const from = this.selected();
    const to = this.rangeEnd();

    return Array.from({ length: 42 }, (_, index) => {
      const iso = addDays(start, index);
      return {
        iso,
        day: Number(iso.slice(8)),
        label: formatLong(iso, this.t.locale),
        outside: !iso.startsWith(month),
        disabled: this.isDisabled(iso),
        selected: iso === from || iso === to,
        between: !!from && !!to && iso > from && iso < to,
      };
    });
  });

  focusDay(): void {
    afterNextRender(
      () => this.host.nativeElement.querySelector<HTMLButtonElement>('[data-day][tabindex="0"]')?.focus(),
      { injector: this.injector },
    );
  }

  protected moveMonth(months: number): void {
    this.focused.set(this.clamp(addMonths(this.focused(), months)));
  }

  protected pick(iso: string): void {
    if (!this.isDisabled(iso)) this.picked.emit(iso);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const current = this.focused();
    const weekday = (fromIso(current).getDay() + 6) % 7;
    const targets: Record<string, () => string> = {
      ArrowLeft: () => addDays(current, -1),
      ArrowRight: () => addDays(current, 1),
      ArrowUp: () => addDays(current, -7),
      ArrowDown: () => addDays(current, 7),
      Home: () => addDays(current, -weekday),
      End: () => addDays(current, 6 - weekday),
      PageUp: () => addMonths(current, -1),
      PageDown: () => addMonths(current, 1),
    };
    const target = targets[event.key];
    if (!target) return;

    event.preventDefault();
    this.focused.set(this.clamp(target()));
    this.focusDay();
  }

  private isDisabled(iso: string): boolean {
    return (!!this.minDate() && iso < this.minDate()) || (!!this.maxDate() && iso > this.maxDate());
  }

  private clamp(iso: string): string {
    if (this.minDate() && iso < this.minDate()) return this.minDate();
    if (this.maxDate() && iso > this.maxDate()) return this.maxDate();
    return iso;
  }
}
