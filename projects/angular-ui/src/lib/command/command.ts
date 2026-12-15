import {
  Component,
  computed,
  contentChildren,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
} from '@angular/core';

import { ModalBase } from '../dialog/modal-base';
import { UI_MESSAGES } from '../i18n/messages';

const EXIT_MS = 150;

let nextId = 0;

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

@Component({
  selector: 'ui-command',
  template: `<ng-content />`,
  host: {
    '[class]': 'classes',
    '(keydown)': 'onKeydown($event)',
  },
})
export class UiCommand {
  private readonly dialog = inject(forwardRef(() => UiCommandDialog), { optional: true });
  private readonly items = signal<UiCommandItem[]>([]);
  private readonly chosen = signal<UiCommandItem | null>(null);

  readonly query = model('');
  readonly filter = input(true);

  readonly id = `ui-command-${nextId++}`;
  readonly visible = computed(() =>
    this.items()
      .filter((item) => item.visible())
      .sort((a, b) => (a.element.compareDocumentPosition(b.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)),
  );
  readonly active = computed(() => {
    const enabled = this.visible().filter((item) => !item.disabled());
    const chosen = this.chosen();
    return chosen && enabled.includes(chosen) ? chosen : (enabled[0] ?? null);
  });

  protected readonly classes = this.dialog
    ? 'flex flex-col w-full text-ink'
    : 'flex flex-col w-full text-ink rounded-xl overflow-hidden border border-line bg-surface';

  constructor() {
    effect(() => {
      if (this.dialog && !this.dialog.open()) untracked(() => this.search(''));
    });
  }

  register(item: UiCommandItem): void {
    this.items.update((items) => [...items, item]);
  }

  unregister(item: UiCommandItem): void {
    this.items.update((items) => items.filter((current) => current !== item));
  }

  search(query: string): void {
    this.query.set(query);
    this.chosen.set(null);
  }

  highlight(item: UiCommandItem): void {
    if (!item.disabled()) this.chosen.set(item);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      const active = this.active();
      if (!active) return;
      event.preventDefault();
      active.choose();
      return;
    }

    const enabled = this.visible().filter((item) => !item.disabled());
    if (!enabled.length) return;
    const current = this.active() ? enabled.indexOf(this.active()!) : -1;
    const targets: Record<string, number> = {
      ArrowDown: (current + 1) % enabled.length,
      ArrowUp: current <= 0 ? enabled.length - 1 : current - 1,
      Home: 0,
      End: enabled.length - 1,
    };
    const target = enabled[targets[event.key]];
    if (!target) return;

    event.preventDefault();
    this.chosen.set(target);
    target.element.scrollIntoView?.({ block: 'nearest' });
  }
}

@Component({
  selector: 'ui-command-input',
  template: `
    <svg class="shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
    <input
      type="text"
      role="combobox"
      aria-expanded="true"
      aria-autocomplete="list"
      autocomplete="off"
      spellcheck="false"
      class="w-full h-11 text-base sm:text-[13px] text-ink outline-none bg-transparent placeholder:text-subtle"
      [attr.aria-label]="placeholder() ?? t.search"
      [attr.aria-controls]="command.id + '-list'"
      [attr.aria-activedescendant]="command.active()?.id ?? null"
      [placeholder]="placeholder() ?? t.search"
      [value]="command.query()"
      (input)="command.search($any($event.target).value)"
    />
  `,
  host: { class: 'flex items-center shrink-0 text-subtle px-3.5 gap-2.5 border-b border-line' },
})
export class UiCommandInput {
  protected readonly t = inject(UI_MESSAGES);
  protected readonly command = inject(UiCommand);

  readonly placeholder = input<string>();
}

@Component({
  selector: 'ui-command-list',
  template: `<ng-content />`,
  host: {
    role: 'listbox',
    class: 'block max-h-80 p-1.5 overflow-y-auto overscroll-contain',
    '[id]': "command.id + '-list'",
    '[attr.aria-label]': 't.commandMenu',
  },
})
export class UiCommandList {
  protected readonly t = inject(UI_MESSAGES);
  protected readonly command = inject(UiCommand);
}

@Component({
  selector: 'ui-command-empty',
  template: `<ng-content />`,
  host: {
    class: 'block text-[13px] text-subtle text-center py-8',
    '[attr.hidden]': "command.visible().length ? '' : null",
  },
})
export class UiCommandEmpty {
  protected readonly command = inject(UiCommand);
}

@Component({
  selector: 'ui-command-item',
  template: `<ng-content />`,
  host: {
    role: 'option',
    class:
      'flex items-center w-full font-medium text-left text-[13px] text-ink px-2.5 py-2 rounded-lg outline-none cursor-pointer select-none gap-2.5 aria-disabled:text-faint aria-disabled:cursor-default data-active:bg-surface-muted [&>svg]:shrink-0 [&>svg]:size-4 [&>svg]:text-subtle',
    '[id]': 'id',
    '[attr.hidden]': "visible() ? null : ''",
    '[attr.aria-selected]': 'isActive()',
    '[attr.aria-disabled]': 'disabled() || null',
    '[attr.data-active]': "isActive() ? '' : null",
    '(mousedown)': '$event.preventDefault()',
    '(pointermove)': 'highlight()',
    '(click)': 'choose()',
  },
})
export class UiCommandItem {
  protected readonly command = inject(UiCommand);
  readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  readonly value = input<string>();
  readonly keywords = input<readonly string[]>([]);
  readonly disabled = input(false);
  readonly selected = output<string>();

  readonly id = `${this.command.id}-item-${nextId++}`;
  readonly visible = computed(() => {
    const query = normalize(this.command.query());
    if (!this.command.filter() || !query) return true;
    return [this.text(), ...this.keywords()].some((text) => normalize(text).includes(query));
  });

  constructor() {
    this.command.register(this);
    inject(DestroyRef).onDestroy(() => this.command.unregister(this));
  }

  choose(): void {
    if (!this.disabled()) this.selected.emit(this.text());
  }

  protected isActive(): boolean {
    return this.command.active() === this;
  }

  protected highlight(): void {
    this.command.highlight(this);
  }

  private text(): string {
    return this.value() ?? this.element.textContent?.trim() ?? '';
  }
}

@Component({
  selector: 'ui-command-group',
  template: `
    @if (heading()) {
      <p class="font-medium text-xs text-subtle px-2.5 pt-2 pb-1.5" aria-hidden="true">{{ heading() }}</p>
    }
    <ng-content />
  `,
  host: {
    role: 'group',
    class: 'block',
    '[attr.aria-label]': 'heading() || null',
    '[attr.hidden]': "hasResults() ? null : ''",
  },
})
export class UiCommandGroup {
  private readonly items = contentChildren(UiCommandItem, { descendants: true });

  readonly heading = input('');

  protected readonly hasResults = computed(() => this.items().some((item) => item.visible()));
}

@Directive({
  selector: 'ui-command-separator',
  host: {
    role: 'separator',
    class: 'block h-px -mx-1.5 my-1.5 bg-line',
    '[attr.hidden]': "command.query() ? '' : null",
  },
})
export class UiCommandSeparator {
  protected readonly command = inject(UiCommand);
}

@Directive({
  selector: '[uiCommandShortcut]',
  host: { class: 'text-xs text-subtle tracking-widest ml-auto', 'aria-hidden': 'true' },
})
export class UiCommandShortcut {}

@Component({
  selector: 'ui-command-dialog',
  styleUrl: '../dialog/dialog.css',
  template: `
    <dialog
      #dialog
      class="w-[calc(100%-2rem)] max-w-lg text-ink mx-auto mt-[12dvh] p-0 rounded-2xl shadow-xl overflow-hidden border-0 bg-surface"
      [attr.aria-label]="title() ?? t.commandMenu"
      (cancel)="onCancel($event)"
      (close)="onNativeClose()"
      (pointerdown)="onPointerDown($event)"
      (click)="onClick($event)"
    >
      @if (rendered()) {
        <ng-content />
      }
    </dialog>
  `,
  host: {
    '[attr.title]': 'null',
    '(document:keydown)': 'onShortcut($event)',
  },
})
export class UiCommandDialog extends ModalBase {
  readonly title = input<string>();
  readonly shortcut = input('');

  protected readonly exitMs = EXIT_MS;

  protected onShortcut(event: KeyboardEvent): void {
    if (!this.shortcut() || !(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== this.shortcut().toLowerCase()) return;
    event.preventDefault();
    this.open.set(!this.open());
  }
}

export const UI_COMMAND = [
  UiCommand,
  UiCommandInput,
  UiCommandList,
  UiCommandEmpty,
  UiCommandItem,
  UiCommandGroup,
  UiCommandSeparator,
  UiCommandShortcut,
  UiCommandDialog,
] as const;
