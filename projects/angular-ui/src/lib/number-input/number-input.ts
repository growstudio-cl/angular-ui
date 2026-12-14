import { Component, computed, inject, input, linkedSignal, model, output, signal } from '@angular/core';
import { FormValueControl, ValidationError } from '@angular/forms/signals';

import { AFFIX_CLASSES, GROUP_CLASSES, GROUP_INPUT_CLASSES, LABEL_CLASSES } from '../field-classes';
import { UiFieldError } from '../field-error/field-error';
import { UI_MESSAGES, validationText } from '../i18n/messages';

let nextId = 0;

@Component({
  selector: 'ui-number-input',
  imports: [UiFieldError],
  templateUrl: './number-input.html',
  host: { class: 'block' },
})
export class UiNumberInput implements FormValueControl<number | null> {
  protected readonly t = inject(UI_MESSAGES);
  readonly value = model<number | null>(null);
  readonly touched = input(false);
  readonly invalid = input(false);
  readonly disabled = input(false);
  readonly name = input('');
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly min = input<number | undefined>(undefined);
  readonly max = input<number | undefined>(undefined);
  readonly touch = output<void>();

  readonly label = input.required<string>();
  readonly placeholder = input('');
  readonly hint = input('');
  readonly prefix = input('');
  readonly suffix = input('');
  readonly decimals = input(0);
  readonly step = input(1);
  readonly stepper = input(false);

  private readonly editing = signal(false);
  private readonly formatter = computed(
    () => new Intl.NumberFormat(this.t.locale, { maximumFractionDigits: this.decimals(), useGrouping: true }),
  );

  protected readonly labelClasses = LABEL_CLASSES;
  protected readonly groupClasses = `${GROUP_CLASSES} gap-2`;
  protected readonly inputClasses = GROUP_INPUT_CLASSES;
  protected readonly affixClasses = AFFIX_CLASSES;
  protected readonly id = `ui-number-${nextId++}`;
  protected readonly text = linkedSignal<number | null, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && this.editing() && this.parse(previous.value) === value ? previous.value : this.format(value),
  });
  protected readonly showError = computed(() => this.touched() && this.invalid());
  protected readonly errorMessage = computed(() => validationText(this.errors()[0], this.t));
  protected readonly describedBy = computed(() => {
    if (this.showError() && this.errorMessage()) return `${this.id}-error`;
    return this.hint() ? `${this.id}-hint` : null;
  });
  protected readonly atMin = computed(() => this.min() !== undefined && (this.value() ?? 0) <= this.min()!);
  protected readonly atMax = computed(() => this.max() !== undefined && (this.value() ?? 0) >= this.max()!);

  protected onInput(element: HTMLInputElement): void {
    this.editing.set(true);
    const fromEnd = element.value.length - (element.selectionStart ?? element.value.length);
    const clean = this.clean(element.value);
    const parsed = this.parse(clean);
    const shown = this.decimals() || parsed === null ? clean : this.format(parsed);

    element.value = shown;
    element.setSelectionRange(shown.length - fromEnd, shown.length - fromEnd);
    this.text.set(shown);
    this.value.set(parsed);
  }

  protected onBlur(): void {
    this.editing.set(false);
    this.text.set(this.format(this.value()));
    this.touch.emit();
  }

  protected move(direction: 1 | -1): void {
    const factor = 10 ** this.decimals();
    const next = Math.round(((this.value() ?? 0) + direction * this.step()) * factor) / factor;
    const clamped = Math.min(this.max() ?? Infinity, Math.max(this.min() ?? -Infinity, next));

    this.editing.set(false);
    this.value.set(clamped);
  }

  protected onArrow(event: Event, direction: 1 | -1): void {
    event.preventDefault();
    this.move(direction);
  }

  private clean(text: string): string {
    const negative = text.trim().startsWith('-') && (this.min() === undefined || this.min()! < 0);
    const allowed = text.replace(this.decimals() ? /[^\d,]/g : /\D/g, '');
    const [whole, ...rest] = allowed.split(',');
    const fraction = rest.length ? `,${rest.join('').slice(0, this.decimals())}` : '';
    return `${negative ? '-' : ''}${whole}${fraction}`;
  }

  private parse(text: string): number | null {
    const normalized = text.replace(/\./g, '').replace(',', '.');
    if (normalized === '' || normalized === '-') return null;
    const value = Number(normalized);
    return Number.isNaN(value) ? null : value;
  }

  private format(value: number | null): string {
    return value === null ? '' : this.formatter().format(value);
  }
}
