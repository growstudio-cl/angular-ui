import { Component, computed, input } from '@angular/core';

export type UiCardVariant = 'default' | 'elevated' | 'muted' | 'danger';
export type UiCardSize = 'sm' | 'md' | 'lg';

const VARIANTS: Record<UiCardVariant, string> = {
  default: 'border border-line bg-surface',
  elevated: 'shadow-[0_12px_32px_-16px_rgb(0_0_0/0.18)] border border-line bg-surface',
  muted: 'border border-transparent bg-surface-muted',
  danger: 'border border-danger-line bg-surface',
};

const SIZES: Record<UiCardSize, { body: string; footer: string }> = {
  sm: { body: 'p-4 gap-3', footer: 'px-4 pb-4' },
  md: { body: 'p-6 gap-5', footer: 'px-6 pb-6' },
  lg: { body: 'p-8 gap-6', footer: 'px-8 pb-8' },
};

@Component({
  selector: 'ui-card',
  templateUrl: './card.html',
  host: {
    '[class]': 'classes()',
    '[attr.title]': 'null',
  },
})
export class UiCard {
  readonly title = input('');
  readonly description = input('');
  readonly variant = input<UiCardVariant>('default');
  readonly size = input<UiCardSize>('md');
  readonly heading = input<'h1' | 'h2'>('h2');

  protected readonly classes = computed(() => `flex flex-col text-ink rounded-2xl overflow-hidden ${VARIANTS[this.variant()]}`);
  protected readonly bodyClasses = computed(() => `flex flex-col empty:hidden ${SIZES[this.size()].body}`);
  protected readonly footerClasses = computed(
    () => `flex items-center justify-end empty:hidden gap-2 ${SIZES[this.size()].footer}`,
  );
}
