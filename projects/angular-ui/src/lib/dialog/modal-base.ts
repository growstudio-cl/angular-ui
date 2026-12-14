import { afterRenderEffect, DestroyRef, Directive, ElementRef, inject, model, signal, untracked, viewChild } from '@angular/core';

import { UI_MESSAGES } from '../i18n/messages';

@Directive()
export abstract class ModalBase {
  protected readonly t = inject(UI_MESSAGES);
  readonly open = model(false);

  protected abstract readonly exitMs: number;

  protected readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly rendered = signal(false);
  private pressedBackdrop = false;
  private exitTimeout?: ReturnType<typeof setTimeout>;

  constructor() {
    afterRenderEffect(() => {
      const open = this.open();
      const rendered = this.rendered();
      untracked(() => this.sync(open, rendered));
    });

    inject(DestroyRef).onDestroy(() => clearTimeout(this.exitTimeout));
  }

  protected closesOnBackdrop(): boolean {
    return true;
  }

  protected onCancel(event: Event): void {
    event.preventDefault();
    this.open.set(false);
  }

  protected onNativeClose(): void {
    if (!this.dialog().nativeElement.open) this.open.set(false);
  }

  protected onPointerDown(event: Event): void {
    this.pressedBackdrop = event.target === this.dialog().nativeElement;
  }

  protected onClick(event: Event): void {
    if (this.closesOnBackdrop() && this.pressedBackdrop && event.target === this.dialog().nativeElement) {
      this.open.set(false);
    }
  }

  protected show(element: HTMLDialogElement): void {
    if (element.showModal) element.showModal();
    else element.setAttribute('open', '');
  }

  private sync(open: boolean, rendered: boolean): void {
    const element = this.dialog().nativeElement;

    if (open) {
      clearTimeout(this.exitTimeout);
      if (!rendered) this.rendered.set(true);
      else if (!element.open) this.show(element);
      return;
    }

    if (element.open) this.hide(element);
    if (rendered) {
      clearTimeout(this.exitTimeout);
      this.exitTimeout = setTimeout(() => this.rendered.set(false), this.exitMs);
    }
  }

  private hide(element: HTMLDialogElement): void {
    if (element.close) element.close();
    else element.removeAttribute('open');
  }
}
