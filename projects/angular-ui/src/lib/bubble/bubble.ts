import { Component, ElementRef, computed, inject, input } from '@angular/core';

export type UiBubbleVariant = 'default' | 'secondary' | 'muted' | 'tinted' | 'outline' | 'ghost' | 'destructive';
export type UiBubbleAlign = 'start' | 'end';
export type UiBubbleReactionsSide = 'top' | 'bottom';

const VARIANTS: Record<UiBubbleVariant, string> = {
  default: 'text-on-bubble bg-bubble',
  secondary: 'text-ink bg-surface-strong',
  muted: 'text-muted bg-surface-muted',
  tinted: 'text-ink bg-bubble/15',
  outline: 'text-ink border border-line bg-surface',
  ghost: 'text-ink',
  destructive: 'text-danger-ink border border-danger-line bg-danger-soft',
};

const GROUPED_CORNERS: Record<UiBubbleAlign, string> = {
  start: '[&:not(:first-child)]:rounded-ss-md [&:not(:last-child)]:rounded-es-md',
  end: '[&:not(:first-child)]:rounded-se-md [&:not(:last-child)]:rounded-ee-md',
};

@Component({
  selector: 'ui-bubble-group',
  template: `<ng-content />`,
  host: { class: 'flex flex-col gap-1' },
})
export class UiBubbleGroup {}

@Component({
  selector: 'ui-bubble, a[uiBubble], button[uiBubble]',
  template: `<ng-content />`,
  host: { '[class]': 'classes()' },
})
export class UiBubble {
  private readonly group = inject(UiBubbleGroup, { optional: true });
  private readonly interactive = ['A', 'BUTTON'].includes(inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName);

  readonly variant = input<UiBubbleVariant>('default');
  readonly align = input<UiBubbleAlign>('start');

  protected readonly classes = computed(() => {
    const ghost = this.variant() === 'ghost';
    return [
      'block',
      ghost ? 'w-full' : 'w-fit max-w-[80%]',
      'text-sm text-left leading-relaxed wrap-break-word',
      this.align() === 'end' && !ghost ? 'ml-auto' : '',
      'has-[>[data-side=bottom]]:mb-4.5 has-[>[data-side=top]]:mt-4.5',
      ghost ? '' : 'px-3.5 py-2.5 rounded-2xl',
      this.group && !ghost ? GROUPED_CORNERS[this.align()] : '',
      this.interactive ? 'transition-opacity cursor-pointer' : '',
      VARIANTS[this.variant()],
      'relative',
      this.interactive ? 'hover:opacity-85' : '',
    ]
      .filter(Boolean)
      .join(' ');
  });
}

@Component({
  selector: 'ui-bubble-reactions',
  template: `<ng-content />`,
  host: {
    '[class]': 'classes()',
    '[attr.data-side]': 'side()',
    '[attr.role]': "label() ? 'img' : null",
    '[attr.aria-label]': 'label() || null',
  },
})
export class UiBubbleReactions {
  readonly side = input<UiBubbleReactionsSide>('bottom');
  readonly align = input<UiBubbleAlign>('end');
  readonly label = input('');

  protected readonly classes = computed(
    () =>
      `inline-flex items-center justify-center h-6 max-h-6 min-w-6 text-xs text-ink leading-none px-1.5 rounded-full ring-3 ring-page gap-0.5 bg-surface-muted absolute ${
        this.side() === 'bottom' ? 'top-full -translate-y-1.5' : 'bottom-full translate-y-1.5'
      } ${this.align() === 'end' ? 'right-3' : 'left-3'} z-10 [&>span]:inline-grid [&>span]:place-items-center [&>span]:h-5 [&>span]:min-w-3.5`,
  );
}

export const UI_BUBBLE = [UiBubble, UiBubbleGroup, UiBubbleReactions] as const;
