import { Component, input } from '@angular/core';

export interface UiChartTooltipItem {
  label: string;
  /** Valor ya formateado. */
  value: string;
  color?: string;
}

export type UiChartTooltipIndicator = 'dot' | 'line' | 'none';

/**
 * Tarjeta con los valores de un punto del gráfico. Los gráficos la muestran solos,
 * pero también se puede usar dentro de un `tooltipTemplate` propio.
 */
@Component({
  selector: 'ui-chart-tooltip',
  host: { class: 'block min-w-32 text-xs px-3 py-2.5 rounded-lg shadow-[0_8px_24px_-4px_rgb(0_0_0/0.14),0_2px_6px_-2px_rgb(0_0_0/0.08)] ring-1 ring-line-subtle bg-surface' },
  template: `
    @if (title() && !hideHeader()) {
      <p class="font-medium text-subtle mb-2">{{ title() }}</p>
    }
    <ul class="flex flex-col gap-1.5">
      @for (item of items(); track $index) {
        <li class="flex items-center gap-2">
          @if (item.color && indicator() !== 'none') {
            <span data-indicator class="shrink-0 rounded-full" [class]="indicator() === 'line' ? 'w-1 h-3' : 'size-2'" [style.background]="item.color"></span>
          }
          <span class="flex-1 min-w-0 text-subtle truncate">{{ item.label }}</span>
          <span class="font-semibold text-ink tabular-nums pl-3">{{ item.value }}</span>
        </li>
      }
    </ul>
    <ng-content />
  `,
})
export class UiChartTooltip {
  readonly title = input<string>();
  readonly items = input<readonly UiChartTooltipItem[]>([]);
  readonly indicator = input<UiChartTooltipIndicator>('dot');
  readonly hideHeader = input(false);
}
