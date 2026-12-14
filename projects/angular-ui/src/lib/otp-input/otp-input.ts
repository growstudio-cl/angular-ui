import { Component, computed, ElementRef, inject, input, model, output, signal, viewChild } from '@angular/core';
import { FormValueControl, ValidationError } from '@angular/forms/signals';

import { LABEL_CLASSES } from '../field-classes';
import { UiFieldError } from '../field-error/field-error';
import { UI_MESSAGES, validationText } from '../i18n/messages';

export type UiOtpMode = 'numeric' | 'alphanumeric';

const REJECTED: Record<UiOtpMode, RegExp> = {
  numeric: /\D/g,
  alphanumeric: /[^a-z0-9]/gi,
};

const SLOT =
  'flex shrink items-center justify-center w-11 h-11 font-semibold text-base text-ink rounded-xl transition-colors border';

let nextId = 0;

@Component({
  selector: 'ui-otp-input',
  imports: [UiFieldError],
  templateUrl: './otp-input.html',
  host: { class: 'block' },
})
export class UiOtpInput implements FormValueControl<string> {
  protected readonly t = inject(UI_MESSAGES);
  readonly value = model('');
  readonly touched = input(false);
  readonly invalid = input(false);
  readonly disabled = input(false);
  readonly name = input('');
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly touch = output<void>();
  readonly completed = output<string>();

  readonly label = input.required<string>();
  readonly length = input(6);
  readonly groupSize = input(0);
  readonly mode = input<UiOtpMode>('numeric');
  readonly hint = input('');

  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');

  protected readonly labelClasses = LABEL_CLASSES;
  protected readonly id = `ui-otp-${nextId++}`;
  protected readonly focused = signal(false);
  protected readonly showError = computed(() => this.touched() && this.invalid());
  protected readonly errorMessage = computed(() => validationText(this.errors()[0], this.t, 'code'));
  protected readonly describedBy = computed(() => {
    if (this.showError() && this.errorMessage()) return `${this.id}-error`;
    return this.hint() ? `${this.id}-hint` : null;
  });

  protected readonly slots = computed(() => {
    const value = this.value();
    const active = this.focused() && !this.disabled() ? Math.min(value.length, this.length() - 1) : -1;

    return Array.from({ length: this.length() }, (_, index) => ({
      index,
      char: value[index] ?? '',
      separated: this.groupSize() > 0 && index > 0 && index % this.groupSize() === 0,
      caret: index === active && !value[index],
      classes: `${SLOT} ${this.slotState(index === active)}`,
    }));
  });

  focus(): void {
    this.field().nativeElement.focus();
  }

  protected onInput(): void {
    const field = this.field().nativeElement;
    const next = field.value.replace(REJECTED[this.mode()], '').slice(0, this.length()).toUpperCase();
    field.value = next;
    if (next === this.value()) return;

    this.value.set(next);
    if (next.length === this.length()) this.completed.emit(next);
  }

  protected onFocus(): void {
    this.focused.set(true);
    this.moveToEnd();
  }

  protected onBlur(): void {
    this.focused.set(false);
    this.touch.emit();
  }

  protected moveToEnd(): void {
    const field = this.field().nativeElement;
    field.setSelectionRange(field.value.length, field.value.length);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home'].includes(event.key)) return;
    event.preventDefault();
    this.moveToEnd();
  }

  private slotState(active: boolean): string {
    if (this.disabled()) return 'text-subtle border-transparent bg-disabled';
    if (this.showError()) return `border-danger bg-surface${active ? ' ring-[3px] ring-danger-ring' : ''}`;
    return active ? 'border-line-focus ring-[3px] ring-focus-ring bg-surface' : 'border-line-strong bg-surface';
  }
}
