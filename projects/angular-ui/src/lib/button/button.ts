import { Component, computed, input } from '@angular/core';

import { UiSpinner } from '../spinner/spinner';

export type UiButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'destructive';
export type UiButtonSize = 'xs' | 'sm' | 'md' | 'lg';
export type UiButtonRadius = 'none' | 'md' | 'xl' | 'full';

const BASE =
  'flex items-center justify-center font-semibold transition-colors gap-2 border cursor-pointer disabled:pointer-events-none [&>svg]:shrink-0 [&>svg]:size-4';

const VARIANTS: Record<UiButtonVariant, string> = {
  primary: 'text-on-primary border-transparent bg-primary hover:bg-primary-hover',
  secondary: 'text-ink border-transparent bg-surface-strong hover:bg-surface-strong/80',
  outline: 'text-ink border-line-strong bg-surface hover:bg-surface-muted',
  ghost: 'text-ink border-transparent hover:bg-surface-muted',
  danger: 'text-danger-ink border-transparent bg-danger-soft hover:bg-danger-soft-hover',
  destructive: 'text-on-danger border-transparent bg-danger hover:bg-danger-hover',
};

const DISABLED_FILLED = 'disabled:text-subtle disabled:border-transparent disabled:bg-disabled';

const DISABLED: Record<UiButtonVariant, string> = {
  primary: DISABLED_FILLED,
  secondary: DISABLED_FILLED,
  outline: DISABLED_FILLED,
  ghost: 'disabled:text-ghost',
  danger: DISABLED_FILLED,
  destructive: DISABLED_FILLED,
};

const SIZES: Record<UiButtonSize, string> = {
  xs: 'h-7 text-xs px-3',
  sm: 'h-9 text-[13px] px-4',
  md: 'h-11 text-sm px-5',
  lg: 'h-12 text-base px-6',
};

const ICON_ONLY_SIZES: Record<UiButtonSize, string> = {
  xs: 'size-7',
  sm: 'size-9',
  md: 'size-11',
  lg: 'size-12',
};

const RADII: Record<UiButtonRadius, string> = {
  none: 'rounded-none',
  md: 'rounded-md',
  xl: 'rounded-xl',
  full: 'rounded-full',
};

@Component({
  selector: 'ui-button',
  imports: [UiSpinner],
  template: `
    <button
      [class]="classes()"
      [type]="type()"
      [disabled]="disabled() || loading()"
      [attr.aria-label]="label() || null"
      [attr.aria-busy]="loading() || null"
    >
      @if (loading()) {
        <ui-spinner size="sm" label="" />
      }
      <ng-content />
    </button>
  `,
  host: { class: 'inline-flex' },
})
export class UiButton {
  readonly type = input<'button' | 'submit'>('button');
  readonly variant = input<UiButtonVariant>('primary');
  readonly size = input<UiButtonSize>('md');
  readonly radius = input<UiButtonRadius>('full');
  readonly iconOnly = input(false);
  readonly label = input('');
  readonly disabled = input(false);
  readonly loading = input(false);

  protected readonly classes = computed(() => {
    const size = this.iconOnly() ? ICON_ONLY_SIZES[this.size()] : `w-full ${SIZES[this.size()]}`;
    const state = this.loading() ? 'cursor-wait [&>svg]:hidden' : DISABLED[this.variant()];
    return `${BASE} ${size} ${RADII[this.radius()]} ${VARIANTS[this.variant()]} ${state}`;
  });
}
