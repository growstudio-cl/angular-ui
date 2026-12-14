import {
  afterNextRender,
  computed,
  Directive,
  ElementRef,
  inject,
  Injector,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ValidationError } from '@angular/forms/signals';

import { FIELD_CLASSES, LABEL_CLASSES } from '../field-classes';
import { UI_MESSAGES, UiErrorContext, validationText } from '../i18n/messages';
import { AnchoredPanel, POPOVER_MODE } from '../popover/anchored-panel';

export interface UiSelectOption {
  value: string;
  label: string;
  group?: string;
  disabled?: boolean;
}

export type UiSelectSize = 'sm' | 'md' | 'lg';

const SIZES: Record<UiSelectSize, string> = {
  sm: 'h-9',
  md: 'h-11',
  lg: 'h-12',
};

const PANEL_SPACE = 330;
const LIST_MAX = 288;
const LIST_MIN = 120;
const SEARCH_HEIGHT = 41;
const TYPEAHEAD_MS = 500;

let nextId = 0;

function normalize(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

@Directive({
  host: {
    class: 'block',
    '(focusout)': 'onFocusOut($event)',
  },
})
export abstract class SelectBase {
  protected readonly t = inject(UI_MESSAGES);
  readonly touched = input(false);
  readonly invalid = input(false);
  readonly disabled = input(false);
  readonly name = input('');
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly touch = output<void>();

  readonly label = input.required<string>();
  readonly options = input.required<readonly UiSelectOption[]>();
  readonly placeholder = input<string>();
  readonly searchPlaceholder = input<string>();
  readonly searchable = input(false);
  readonly hint = input('');
  readonly size = input<UiSelectSize>('md');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchBox');
  private typed = '';
  private typedTimeout?: ReturnType<typeof setTimeout>;
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  abstract readonly multiple: boolean;
  protected abstract isSelected(option: UiSelectOption): boolean;
  protected abstract choose(option: UiSelectOption): void;
  protected abstract readonly triggerText: () => string;

  protected readonly labelClasses = LABEL_CLASSES;
  protected readonly id = `ui-select-${nextId++}`;
  protected readonly popoverMode = POPOVER_MODE;
  private readonly popover = new AnchoredPanel(
    this.host,
    () => this.trigger().nativeElement,
    () => {
      this.close();
      this.touch.emit();
    },
  );
  protected readonly isOpen = this.popover.isOpen;
  protected readonly openUp = this.popover.openUp;
  protected readonly position = this.popover.position;
  protected readonly listHeight = signal(LIST_MAX);
  protected readonly activeIndex = signal(-1);
  protected readonly query = signal('');
  private readonly filtered = computed(() => {
    const query = normalize(this.query().trim());
    return query ? this.options().filter((option) => normalize(option.label).includes(query)) : this.options();
  });

  protected readonly groups = computed(() => {
    const byName = new Map<string, UiSelectOption[]>();
    for (const option of this.filtered()) {
      const name = option.group ?? '';
      byName.set(name, [...(byName.get(name) ?? []), option]);
    }

    let index = 0;
    return [...byName].map(([name, options]) => ({
      name,
      items: options.map((option) => ({ option, index: index++ })),
    }));
  });

  private readonly ordered = computed(() => this.groups().flatMap((group) => group.items.map((item) => item.option)));
  protected readonly showError = computed(() => this.touched() && this.invalid());
  protected readonly errorContext: UiErrorContext = 'field';
  protected readonly errorMessage = computed(() => validationText(this.errors()[0], this.t, this.errorContext));
  protected readonly describedBy = computed(() => {
    if (this.showError() && this.errorMessage()) return `${this.id}-error`;
    return this.hint() ? `${this.id}-hint` : null;
  });
  protected readonly activeId = computed(() =>
    this.isOpen() && this.activeIndex() >= 0 ? `${this.id}-option-${this.activeIndex()}` : null,
  );
  protected readonly triggerClasses = computed(
    () => `flex items-center justify-between text-left cursor-pointer gap-2 ${SIZES[this.size()]} ${FIELD_CLASSES}`,
  );

  protected toggle(): void {
    this.focusTrigger();
    if (this.isOpen()) {
      this.close();
    } else {
      this.open();
    }
  }

  protected close(): void {
    this.popover.close();
    this.activeIndex.set(-1);
    this.query.set('');
  }

  protected select(option: UiSelectOption): void {
    if (option.disabled) return;

    this.choose(option);
    if (!this.multiple) {
      this.focusTrigger();
      this.close();
    }
  }

  protected setActive(option: UiSelectOption, index: number): void {
    if (!option.disabled) this.activeIndex.set(index);
  }

  protected search(query: string): void {
    this.query.set(query);
    this.activeIndex.set(-1);
    this.activate(this.enabledIndexes()[0]);
  }

  protected keepFocus(event: Event): void {
    if (!(event.target instanceof HTMLInputElement)) event.preventDefault();
  }

  protected onFocusOut(event: FocusEvent): void {
    if (this.host.nativeElement.contains(event.relatedTarget as Node | null)) return;

    this.close();
    this.touch.emit();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const { key } = event;
    const inSearch = event.target instanceof HTMLInputElement;
    const isCharacter = key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;

    if (!inSearch && isCharacter && (key !== ' ' || this.typed)) {
      event.preventDefault();
      this.typeahead(key);
      return;
    }

    if (!this.isOpen()) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
        event.preventDefault();
        this.open();
      }
      return;
    }

    if (key === 'Tab') {
      this.focusTrigger();
      this.close();
      return;
    }

    const enabled = this.enabledIndexes();
    const position = enabled.indexOf(this.activeIndex());

    if (key === 'ArrowDown') this.activate(enabled[Math.min(position + 1, enabled.length - 1)]);
    else if (key === 'ArrowUp') this.activate(enabled[Math.max(position - 1, 0)]);
    else if (key === 'Home' && !inSearch) this.activate(enabled[0]);
    else if (key === 'End' && !inSearch) this.activate(enabled[enabled.length - 1]);
    else if (key === 'Enter' || (key === ' ' && !inSearch)) {
      const option = this.ordered()[this.activeIndex()];
      if (option) this.select(option);
    } else if (key === 'Escape') {
      event.stopPropagation();
      this.focusTrigger();
      this.close();
    } else {
      return;
    }

    event.preventDefault();
  }

  private focusTrigger(): void {
    this.trigger().nativeElement.focus();
  }

  private open(): void {
    if (this.disabled()) return;

    const room = this.popover.open(PANEL_SPACE) - (this.searchable() ? SEARCH_HEIGHT : 0);
    this.listHeight.set(Math.max(LIST_MIN, Math.min(LIST_MAX, room)));
    afterNextRender(() => this.panel()?.nativeElement.showPopover?.(), { injector: this.injector });

    const selected = this.ordered().findIndex((option) => !option.disabled && this.isSelected(option));
    this.activate(selected >= 0 ? selected : this.enabledIndexes()[0]);

    if (this.searchable()) {
      afterNextRender(() => this.searchInput()?.nativeElement.focus(), { injector: this.injector });
    }
  }

  private activate(index: number | undefined): void {
    if (index === undefined) return;

    this.activeIndex.set(index);
    afterNextRender(
      () => this.host.nativeElement.querySelector(`#${this.id}-option-${index}`)?.scrollIntoView?.({ block: 'nearest' }),
      { injector: this.injector },
    );
  }

  private enabledIndexes(): number[] {
    return this.ordered().flatMap((option, index) => (option.disabled ? [] : [index]));
  }

  private typeahead(character: string): void {
    if (this.searchable()) {
      if (!this.isOpen()) this.open();
      this.search(this.query() + character);
      return;
    }

    clearTimeout(this.typedTimeout);
    this.typed += normalize(character);
    this.typedTimeout = setTimeout(() => (this.typed = ''), TYPEAHEAD_MS);

    const index = this.ordered().findIndex((option) => !option.disabled && normalize(option.label).startsWith(this.typed));
    if (index < 0) return;

    if (this.isOpen()) this.activate(index);
    else if (!this.multiple) this.choose(this.ordered()[index]);
  }
}
