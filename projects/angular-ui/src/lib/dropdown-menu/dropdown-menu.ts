import {
  afterNextRender,
  afterRenderEffect,
  Component,
  contentChild,
  Directive,
  ElementRef,
  inject,
  Injector,
  input,
  model,
  signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

import { AnchoredPanel, POPOVER_MODE } from '../popover/anchored-panel';

const SPACE = 280;
const ITEMS = '[role^="menuitem"]:not([disabled]):not([aria-disabled="true"])';
const ITEM_CLASSES =
  'flex items-center w-full text-left text-[13px] px-2.5 py-2 rounded-lg outline-none cursor-pointer gap-2 disabled:text-faint disabled:cursor-default focus:bg-surface-muted [&>svg]:shrink-0 [&>svg]:size-4';

let nextId = 0;

@Directive({
  selector: 'ng-template[uiMenuContent]',
})
export class UiMenuContent {
  readonly template = inject(TemplateRef);
}

@Component({
  selector: 'ui-dropdown-menu',
  imports: [NgTemplateOutlet],
  templateUrl: './dropdown-menu.html',
  host: {
    class: 'inline-block',
    '(focusout)': 'onFocusOut($event)',
    '(keydown)': 'onKeydown($event)',
  },
})
export class UiDropdownMenu {
  readonly align = input<'start' | 'end'>('start');
  readonly width = input(224);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly anchor = viewChild.required<ElementRef<HTMLElement>>('anchor');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private readonly popover = new AnchoredPanel(this.host, () => this.anchor().nativeElement, () => this.close());
  private typed = '';

  protected readonly content = contentChild.required(UiMenuContent);
  protected readonly id = `ui-menu-${nextId++}`;
  protected readonly popoverMode = POPOVER_MODE;
  readonly isOpen = this.popover.isOpen;
  protected readonly position = this.popover.position;
  protected readonly maxHeight = signal(SPACE);

  constructor() {
    afterRenderEffect(() => {
      const trigger = this.trigger();
      trigger.setAttribute('aria-haspopup', 'menu');
      trigger.setAttribute('aria-expanded', String(this.isOpen()));
    });
  }

  close(restoreFocus = false): void {
    if (restoreFocus) this.trigger().focus();
    this.popover.close();
  }

  protected toggle(event: MouseEvent): void {
    if (this.isOpen()) this.close();
    else this.open(event.detail === 0 ? 'first' : 'panel');
  }

  protected onKeydown(event: KeyboardEvent): void {
    const { key } = event;

    if (!this.isOpen()) {
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault();
        this.open(key === 'ArrowDown' ? 'first' : 'last');
      }
      return;
    }

    if (key === 'Tab') {
      this.close(true);
      return;
    }

    if (key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.close(true);
      return;
    }

    const items = this.items();
    const current = items.indexOf(document.activeElement as HTMLElement);
    const targets: Record<string, number> = {
      ArrowDown: (current + 1) % items.length,
      ArrowUp: current <= 0 ? items.length - 1 : current - 1,
      Home: 0,
      End: items.length - 1,
    };
    let target: HTMLElement | undefined = items[targets[key]];

    if (!target && key.length === 1 && key !== ' ') {
      this.typed = key.toLowerCase();
      const ordered = [...items.slice(current + 1), ...items.slice(0, current + 1)];
      target = ordered.find((item) => item.textContent?.trim().toLowerCase().startsWith(this.typed));
    }

    if (!target) return;
    event.preventDefault();
    target.focus();
  }

  protected onPointerMove(event: PointerEvent): void {
    const item = (event.target as HTMLElement).closest<HTMLElement>(ITEMS);
    if (item && item !== document.activeElement) item.focus({ preventScroll: true });
  }

  protected onFocusOut(event: FocusEvent): void {
    if (this.isOpen() && !this.host.nativeElement.contains(event.relatedTarget as Node | null)) this.close();
  }

  private open(focus: 'panel' | 'first' | 'last'): void {
    this.popover.align = this.align();
    this.popover.fixedWidth = this.width();
    this.maxHeight.set(Math.max(120, this.popover.open(SPACE)));

    afterNextRender(
      () => {
        const panel = this.panel()?.nativeElement;
        if (!panel) return;
        panel.showPopover?.();
        const items = this.items();
        const target = focus === 'panel' ? panel : focus === 'first' ? items[0] : items[items.length - 1];
        target?.focus();
      },
      { injector: this.injector },
    );
  }

  private trigger(): HTMLElement {
    const anchor = this.anchor().nativeElement;
    return anchor.querySelector<HTMLElement>('button, a, [tabindex]') ?? anchor;
  }

  private items(): HTMLElement[] {
    return [...(this.panel()?.nativeElement.querySelectorAll<HTMLElement>(ITEMS) ?? [])];
  }
}

@Directive({
  selector: 'button[uiMenuItem], a[uiMenuItem]',
  host: {
    role: 'menuitem',
    tabindex: '-1',
    '[class]': 'classes()',
    '[attr.type]': "isButton ? 'button' : null",
    '(click)': 'menu.close(true)',
  },
})
export class UiMenuItem {
  readonly variant = input<'default' | 'danger'>('default', { alias: 'uiMenuItemVariant' });

  protected readonly menu = inject(UiDropdownMenu);
  protected readonly isButton = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName === 'BUTTON';

  protected classes(): string {
    return `${ITEM_CLASSES} ${this.variant() === 'danger' ? 'text-danger-ink focus:bg-danger-soft' : 'text-ink'}`;
  }
}

@Component({
  selector: 'button[uiMenuCheckbox]',
  template: `
    <span class="grid shrink-0 place-items-center size-4" aria-hidden="true">
      @if (checked()) {
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      }
    </span>
    <ng-content />
  `,
  host: {
    type: 'button',
    role: 'menuitemcheckbox',
    tabindex: '-1',
    class: `${ITEM_CLASSES} text-ink`,
    '[attr.aria-checked]': 'checked()',
    '(click)': 'checked.set(!checked())',
  },
})
export class UiMenuCheckbox {
  readonly checked = model(false);
}

@Component({
  selector: 'button[uiMenuRadio]',
  template: `
    <span class="grid shrink-0 place-items-center size-4" aria-hidden="true">
      @if (checked()) {
        <span class="size-2 rounded-full bg-current"></span>
      }
    </span>
    <ng-content />
  `,
  host: {
    type: 'button',
    role: 'menuitemradio',
    tabindex: '-1',
    class: `${ITEM_CLASSES} text-ink`,
    '[attr.aria-checked]': 'checked()',
    '(click)': 'menu.close(true)',
  },
})
export class UiMenuRadio {
  readonly checked = input(false);

  protected readonly menu = inject(UiDropdownMenu);
}

@Directive({
  selector: 'ui-menu-label',
  host: { class: 'block font-semibold text-xs text-subtle px-2.5 py-1.5' },
})
export class UiMenuLabel {}

@Directive({
  selector: 'ui-menu-separator',
  host: { class: 'block h-px my-1 bg-line', role: 'separator' },
})
export class UiMenuSeparator {}

@Directive({
  selector: '[uiMenuShortcut]',
  host: { class: 'text-xs text-subtle tracking-widest ml-auto', 'aria-hidden': 'true' },
})
export class UiMenuShortcut {}

export const UI_DROPDOWN_MENU = [
  UiDropdownMenu,
  UiMenuContent,
  UiMenuItem,
  UiMenuCheckbox,
  UiMenuRadio,
  UiMenuLabel,
  UiMenuSeparator,
  UiMenuShortcut,
] as const;
