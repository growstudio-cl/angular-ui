import { Component, computed, input } from '@angular/core';

export type UiBadgeVariant = 'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'danger';
export type UiBadgeSize = 'sm' | 'md';

const VARIANTS: Record<UiBadgeVariant, string> = {
  default: 'text-on-primary border-transparent bg-primary',
  secondary: 'text-ink border-transparent bg-surface-muted',
  outline: 'text-ink border-line-strong bg-surface',
  success: 'text-success-ink border-transparent bg-success-soft',
  warning: 'text-warning-ink border-transparent bg-warning-soft',
  danger: 'text-danger-ink border-transparent bg-danger-soft',
};

const SIZES: Record<UiBadgeSize, string> = {
  sm: 'h-5 text-[11px] px-2',
  md: 'h-6 text-xs px-2.5',
};

@Component({
  selector: 'ui-badge',
  template: `
    @if (dot()) {
      <span class="size-1.5 rounded-full bg-current" aria-hidden="true"></span>
    }
    <ng-content />
  `,
  host: { '[class]': 'classes()' },
})
export class UiBadge {
  readonly variant = input<UiBadgeVariant>('default');
  readonly size = input<UiBadgeSize>('md');
  readonly dot = input(false);

  protected readonly classes = computed(
    () =>
      `inline-flex items-center font-medium whitespace-nowrap rounded-full gap-1.5 border [&>svg]:size-3 ${SIZES[this.size()]} ${VARIANTS[this.variant()]}`,
  );
}
