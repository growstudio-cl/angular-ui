import { Component, computed, input } from '@angular/core';

export type UiSeparatorOrientation = 'horizontal' | 'vertical';
export type UiSeparatorVariant = 'solid' | 'dashed';

const LINES: Record<UiSeparatorOrientation, Record<UiSeparatorVariant, string>> = {
  horizontal: {
    solid: 'h-px bg-line',
    dashed: 'h-px border-t border-dashed border-line-strong',
  },
  vertical: {
    solid: 'w-px bg-line',
    dashed: 'w-px border-l border-dashed border-line-strong',
  },
};

@Component({
  selector: 'ui-separator',
  template: `
    @if (label()) {
      <span aria-hidden="true" [class]="'flex-1 ' + line()"></span>
      <span class="font-medium text-xs text-subtle whitespace-nowrap">{{ label() }}</span>
      <span aria-hidden="true" [class]="'flex-1 ' + line()"></span>
    }
  `,
  host: {
    '[class]': 'classes()',
    '[attr.role]': 'role()',
    '[attr.aria-orientation]': "role() === 'separator' ? orientation() : null",
    '[attr.aria-hidden]': "decorative() && !label() ? 'true' : null",
  },
})
export class UiSeparator {
  readonly orientation = input<UiSeparatorOrientation>('horizontal');
  readonly variant = input<UiSeparatorVariant>('solid');
  readonly label = input('');
  readonly decorative = input(true);

  protected readonly line = computed(() => LINES[this.orientation()][this.variant()]);
  protected readonly role = computed(() => (this.decorative() || this.label() ? null : 'separator'));

  protected readonly classes = computed(() => {
    const vertical = this.orientation() === 'vertical';
    if (this.label()) return `flex items-center gap-3 ${vertical ? 'flex-col self-stretch' : 'w-full'}`;
    return `block shrink-0 ${vertical ? 'self-stretch min-h-4' : 'w-full'} ${this.line()}`;
  });
}
