import { DestroyRef, Directive, ElementRef, inject, input } from '@angular/core';

import { POPOVER_MODE } from '../popover/anchored-panel';

export type UiTooltipPosition = 'top' | 'bottom' | 'left' | 'right';

const CLASSES = 'w-max max-w-60 font-medium text-xs text-on-primary leading-snug m-0 px-2.5 py-1.5 rounded-lg shadow-lg overflow-visible pointer-events-none border-0 bg-primary fixed inset-auto z-50';
const DELAY_MS = 150;
const GAP = 8;
const MARGIN = 8;

const OPPOSITE: Record<UiTooltipPosition, UiTooltipPosition> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

let nextId = 0;

@Directive({
  selector: '[uiTooltip]',
})
export class UiTooltip {
  readonly text = input.required<string>({ alias: 'uiTooltip' });
  readonly position = input<UiTooltipPosition>('top', { alias: 'uiTooltipPosition' });

  private readonly anchor = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly id = `ui-tooltip-${nextId++}`;
  private tooltip?: HTMLElement;
  private timeout?: ReturnType<typeof setTimeout>;
  private listeners?: AbortController;

  constructor() {
    const events = new AbortController();
    const listen = (name: string, handler: () => void) => this.anchor.addEventListener(name, handler, { signal: events.signal });

    listen('mouseenter', () => this.schedule());
    listen('mouseleave', () => this.hide());
    listen('focusin', () => this.schedule());
    listen('focusout', () => this.hide());
    listen('pointerdown', () => this.hide());

    inject(DestroyRef).onDestroy(() => {
      events.abort();
      this.hide();
    });
  }

  private schedule(): void {
    clearTimeout(this.timeout);
    this.timeout = setTimeout(() => this.show(), DELAY_MS);
  }

  private show(): void {
    if (this.tooltip || !this.text()) return;

    const tooltip = document.createElement('div');
    tooltip.id = this.id;
    tooltip.className = CLASSES;
    tooltip.textContent = this.text();
    tooltip.setAttribute('role', 'tooltip');
    if (POPOVER_MODE) tooltip.setAttribute('popover', POPOVER_MODE);
    (this.anchor.closest('dialog') ?? document.body).appendChild(tooltip);
    tooltip.showPopover?.();
    this.tooltip = tooltip;
    this.place(tooltip);
    this.anchor.setAttribute('aria-describedby', this.id);

    this.listeners = new AbortController();
    const options = { signal: this.listeners.signal, capture: true, passive: true };
    document.addEventListener('scroll', () => this.hide(), options);
    document.addEventListener('keydown', (event) => event.key === 'Escape' && this.hide(), options);
  }

  private hide(): void {
    clearTimeout(this.timeout);
    this.listeners?.abort();
    if (!this.tooltip) return;

    this.tooltip.remove();
    this.tooltip = undefined;
    this.anchor.removeAttribute('aria-describedby');
  }

  private place(tooltip: HTMLElement): void {
    const anchor = this.anchor.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = tooltip;
    const fits: Record<UiTooltipPosition, boolean> = {
      top: anchor.top >= height + GAP,
      bottom: window.innerHeight - anchor.bottom >= height + GAP,
      left: anchor.left >= width + GAP,
      right: window.innerWidth - anchor.right >= width + GAP,
    };
    const side = fits[this.position()] ? this.position() : OPPOSITE[this.position()];
    const vertical = side === 'top' || side === 'bottom';
    const left = vertical ? anchor.left + (anchor.width - width) / 2 : side === 'left' ? anchor.left - width - GAP : anchor.right + GAP;
    const top = vertical ? (side === 'top' ? anchor.top - height - GAP : anchor.bottom + GAP) : anchor.top + (anchor.height - height) / 2;

    tooltip.style.left = `${Math.max(MARGIN, Math.min(left, window.innerWidth - width - MARGIN))}px`;
    tooltip.style.top = `${Math.max(MARGIN, top)}px`;
    tooltip.dataset['side'] = side;
  }
}
