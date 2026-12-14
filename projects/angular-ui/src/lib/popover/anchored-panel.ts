import { DestroyRef, ElementRef, inject, signal } from '@angular/core';

export interface PanelPosition {
  left: number;
  width: number;
  top: number | null;
  bottom: number | null;
}

export const POPOVER_MODE =
  typeof HTMLElement !== 'undefined' && 'showPopover' in HTMLElement.prototype ? 'manual' : null;

const GAP = 4;
const MARGIN = 8;

export class AnchoredPanel {
  readonly isOpen = signal(false);
  readonly openUp = signal(false);
  readonly position = signal<PanelPosition>({ left: 0, width: 0, top: 0, bottom: null });

  align: 'start' | 'end' = 'start';

  private listeners?: AbortController;

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly anchor: () => HTMLElement,
    private readonly dismiss: () => void,
    public fixedWidth = 0,
    private readonly fixedHeight = 0,
  ) {
    inject(DestroyRef).onDestroy(() => this.listeners?.abort());
  }

  open(spaceNeeded: number): number {
    const rect = this.anchor().getBoundingClientRect();
    const below = window.innerHeight - rect.bottom;
    const up = below < spaceNeeded && rect.top > below;

    this.openUp.set(up);
    this.reposition();
    this.isOpen.set(true);
    this.listen();

    return (up ? rect.top : below) - MARGIN * 2;
  }

  close(): void {
    this.listeners?.abort();
    this.isOpen.set(false);
  }

  private reposition(): void {
    const rect = this.anchor().getBoundingClientRect();
    const width = this.fixedWidth || rect.width;
    const up = this.openUp();

    const anchored = this.align === 'end' ? rect.right - width : rect.left;
    const left = Math.max(MARGIN, Math.min(anchored, window.innerWidth - width - MARGIN));
    const room = up ? rect.top : window.innerHeight - rect.bottom;

    if (this.fixedHeight && room < this.fixedHeight + GAP + MARGIN) {
      const top = Math.max(MARGIN, window.innerHeight - this.fixedHeight - MARGIN);
      this.position.set({ left, width, top, bottom: null });
      return;
    }

    this.position.set({
      left,
      width,
      top: up ? null : rect.bottom + GAP,
      bottom: up ? window.innerHeight - rect.top + GAP : null,
    });
  }

  private listen(): void {
    this.listeners?.abort();
    this.listeners = new AbortController();
    const { signal: abort } = this.listeners;
    const isOutside = (target: EventTarget | null) => !this.host.nativeElement.contains(target as Node);

    document.addEventListener('pointerdown', (event) => isOutside(event.target) && this.dismiss(), { signal: abort });
    document.addEventListener('scroll', (event) => isOutside(event.target) && this.reposition(), {
      signal: abort,
      capture: true,
      passive: true,
    });
    window.addEventListener('resize', () => this.reposition(), { signal: abort, passive: true });
  }
}
