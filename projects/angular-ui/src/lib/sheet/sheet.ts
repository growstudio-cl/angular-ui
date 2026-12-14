import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, contentChild, Directive, inject, input, TemplateRef } from '@angular/core';

import { ModalBase } from '../dialog/modal-base';

export type UiSheetSide = 'right' | 'left' | 'top' | 'bottom';
export type UiSheetSize = 'sm' | 'md' | 'lg';

const SIDES: Record<UiSheetSide, string> = {
  right: 'w-full h-dvh max-h-none my-0 mr-0 ml-auto rounded-l-2xl',
  left: 'w-full h-dvh max-h-none my-0 ml-0 mr-auto rounded-r-2xl',
  top: 'w-full max-w-none max-h-[85dvh] mx-0 mt-0 mb-auto rounded-b-2xl',
  bottom: 'w-full max-w-none max-h-[85dvh] mx-0 mt-auto mb-0 rounded-t-2xl',
};

const SIZES: Record<UiSheetSize, string> = {
  sm: 'max-w-[min(20rem,calc(100%-3rem))]',
  md: 'max-w-[min(26rem,calc(100%-3rem))]',
  lg: 'max-w-[min(36rem,calc(100%-3rem))]',
};

const EXIT_MS = 250;
const DISMISS_DISTANCE = 100;

let nextId = 0;

@Directive({
  selector: 'ng-template[uiSheetContent]',
})
export class UiSheetContent {
  readonly template = inject(TemplateRef);
}

@Component({
  selector: 'ui-sheet',
  imports: [NgTemplateOutlet],
  templateUrl: './sheet.html',
  styleUrl: './sheet.css',
  host: { '[attr.title]': 'null' },
})
export class UiSheet extends ModalBase {
  readonly title = input.required<string>();
  readonly description = input('');
  readonly side = input<UiSheetSide>('right');
  readonly size = input<UiSheetSize>('md');

  private dragStart: number | null = null;

  protected readonly exitMs = EXIT_MS;
  protected readonly lazy = contentChild(UiSheetContent);
  protected readonly id = `ui-sheet-${nextId++}`;
  protected readonly draggable = computed(() => this.side() === 'bottom');
  protected readonly horizontal = computed(() => this.side() === 'left' || this.side() === 'right');
  protected readonly classes = computed(() => `${SIDES[this.side()]} ${this.horizontal() ? SIZES[this.size()] : ''}`);

  protected override show(element: HTMLDialogElement): void {
    element.style.translate = '';
    super.show(element);
  }

  protected startDrag(event: PointerEvent): void {
    if (!this.draggable()) return;

    this.dragStart = event.clientY;
    this.capture(event);
    this.dialog().nativeElement.classList.add('dragging');
  }

  private capture(event: PointerEvent): void {
    try {
      (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
    } catch {
      return;
    }
  }

  protected drag(event: PointerEvent): void {
    if (this.dragStart === null) return;
    this.dialog().nativeElement.style.translate = `0 ${Math.max(0, event.clientY - this.dragStart)}px`;
  }

  protected endDrag(event: PointerEvent): void {
    if (this.dragStart === null) return;

    const dismissed = event.type === 'pointerup' && event.clientY - this.dragStart > DISMISS_DISTANCE;
    const element = this.dialog().nativeElement;
    this.dragStart = null;
    element.classList.remove('dragging');

    if (dismissed) this.open.set(false);
    else element.style.translate = '';
  }
}
