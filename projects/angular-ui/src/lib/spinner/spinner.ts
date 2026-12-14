import { Component, computed, input } from '@angular/core';

export type UiSpinnerSize = 'sm' | 'md' | 'lg';

const SIZES: Record<UiSpinnerSize, string> = {
  sm: 'size-4',
  md: 'size-6',
  lg: 'size-10',
};

@Component({
  selector: 'ui-spinner',
  template: `
    <svg class="animate-spin" [class]="classes()" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle class="opacity-25" cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>
  `,
  host: {
    class: 'inline-flex shrink-0',
    '[attr.role]': "label() ? 'status' : null",
    '[attr.aria-label]': 'label() || null',
  },
})
export class UiSpinner {
  readonly size = input<UiSpinnerSize>('md');
  readonly label = input('Cargando');

  protected readonly classes = computed(() => SIZES[this.size()]);
}
