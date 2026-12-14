import { Component, computed, input } from '@angular/core';

export type UiProgressVariant = 'default' | 'brand' | 'success' | 'warning' | 'danger';
export type UiProgressSize = 'sm' | 'md' | 'lg';

const VARIANTS: Record<UiProgressVariant, string> = {
  default: 'bg-primary',
  brand: 'bg-chart-4',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
};

const SIZES: Record<UiProgressSize, string> = {
  sm: 'h-1',
  md: 'h-2',
  lg: 'h-3',
};

@Component({
  selector: 'ui-progress',
  templateUrl: './progress.html',
  styleUrl: './progress.css',
  host: { class: 'block' },
})
export class UiProgress {
  readonly label = input.required<string>();
  readonly value = input(0);
  readonly max = input(100);
  readonly variant = input<UiProgressVariant>('default');
  readonly size = input<UiProgressSize>('md');
  readonly showLabel = input(false);
  readonly showValue = input(false);
  readonly indeterminate = input(false);

  protected readonly percent = computed(() => {
    const max = this.max();
    return max > 0 ? Math.round(Math.min(100, Math.max(0, (this.value() / max) * 100))) : 0;
  });
  protected readonly trackClasses = computed(() => `w-full rounded-full overflow-hidden bg-surface-muted ${SIZES[this.size()]}`);
  protected readonly barClasses = computed(() => `w-full h-full rounded-full ${VARIANTS[this.variant()]}`);
}
