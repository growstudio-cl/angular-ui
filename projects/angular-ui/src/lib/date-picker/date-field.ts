import {
  afterNextRender,
  computed,
  Directive,
  ElementRef,
  inject,
  Injector,
  input,
  output,
  viewChild,
} from '@angular/core';
import { ValidationError } from '@angular/forms/signals';

import { UiCalendar } from '../calendar/calendar';
import { FIELD_CLASSES, LABEL_CLASSES } from '../field-classes';
import { UI_MESSAGES, validationText } from '../i18n/messages';
import { AnchoredPanel, POPOVER_MODE } from '../popover/anchored-panel';

const PANEL_WIDTH = 278;
const PANEL_HEIGHT = 340;

let nextId = 0;

@Directive({
  host: {
    class: 'block',
    '(focusout)': 'onFocusOut($event)',
    '(keydown.escape)': 'onEscape($event)',
  },
})
export abstract class DateField {
  protected readonly t = inject(UI_MESSAGES);
  readonly touched = input(false);
  readonly invalid = input(false);
  readonly disabled = input(false);
  readonly name = input('');
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly touch = output<void>();

  readonly label = input.required<string>();
  readonly placeholder = input<string>();
  readonly hint = input('');
  readonly minDate = input('');
  readonly maxDate = input('');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private readonly calendar = viewChild(UiCalendar);
  private readonly popover = new AnchoredPanel(
    this.host,
    () => this.trigger().nativeElement,
    () => this.dismiss(),
    PANEL_WIDTH,
    PANEL_HEIGHT,
  );

  abstract readonly start: () => string;
  abstract readonly end: () => string;
  protected abstract readonly text: () => string;
  protected abstract pick(iso: string): boolean;

  protected readonly labelClasses = LABEL_CLASSES;
  protected readonly triggerClasses = `flex items-center justify-between h-11 text-left cursor-pointer gap-2 ${FIELD_CLASSES}`;
  protected readonly id = `ui-date-${nextId++}`;
  protected readonly popoverMode = POPOVER_MODE;
  protected readonly isOpen = this.popover.isOpen;
  protected readonly position = this.popover.position;
  protected readonly showError = computed(() => this.touched() && this.invalid());
  protected readonly errorMessage = computed(() => validationText(this.errors()[0], this.t));
  protected readonly describedBy = computed(() => {
    if (this.showError() && this.errorMessage()) return `${this.id}-error`;
    return this.hint() ? `${this.id}-hint` : null;
  });

  protected toggle(): void {
    this.trigger().nativeElement.focus();
    if (this.isOpen()) {
      this.popover.close();
      return;
    }

    if (this.disabled()) return;

    this.popover.open(PANEL_HEIGHT);
    afterNextRender(
      () => {
        this.panel()?.nativeElement.showPopover?.();
        this.calendar()?.focusDay();
      },
      { injector: this.injector },
    );
  }

  protected onPicked(iso: string): void {
    if (!this.pick(iso)) return;

    this.trigger().nativeElement.focus();
    this.popover.close();
  }

  protected onEscape(event: Event): void {
    if (!this.isOpen()) return;

    event.preventDefault();
    event.stopPropagation();
    this.trigger().nativeElement.focus();
    this.popover.close();
  }

  protected keepFocus(event: Event): void {
    event.preventDefault();
  }

  protected onFocusOut(event: FocusEvent): void {
    if (!this.host.nativeElement.contains(event.relatedTarget as Node | null)) this.dismiss();
  }

  private dismiss(): void {
    this.popover.close();
    this.touch.emit();
  }
}
