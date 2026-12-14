import { Component, computed, input, signal } from '@angular/core';

import { foldSeries, formatNumber, SERIES_COLORS } from './scale';

export interface UiDonutItem {
  label: string;
  value: number;
}

const RADIUS = 42;
const LENGTH = 2 * Math.PI * RADIUS;
const STROKE = 9;
const GAP = STROKE + 2.5;

@Component({
  selector: 'ui-donut-chart',
  templateUrl: './donut-chart.html',
  host: { class: 'block' },
})
export class UiDonutChart {
  readonly label = input.required<string>();
  readonly items = input.required<readonly UiDonutItem[]>();
  readonly totalLabel = input('Total');
  readonly format = input<(value: number) => string>(formatNumber);

  protected readonly radius = RADIUS;
  protected readonly stroke = STROKE;
  protected readonly active = signal<number | null>(null);

  private readonly folded = computed(() =>
    foldSeries(this.items().map((item) => ({ name: item.label, values: [Math.max(0, item.value)] }))),
  );
  protected readonly total = computed(() => this.folded().reduce((sum, item) => sum + item.values[0], 0));

  protected readonly segments = computed(() => {
    const total = this.total();
    const gap = this.folded().length > 1 ? GAP : 0;
    let offset = 0;

    return this.folded().map((item, index) => {
      const value = item.values[0];
      const length = total ? (value / total) * LENGTH : 0;
      const segment = {
        label: item.name,
        value,
        percent: total ? Math.round((value / total) * 100) : 0,
        color: SERIES_COLORS[index],
        dash: `${Math.max(0.01, length - gap)} ${LENGTH}`,
        offset: -(offset + gap / 2),
      };
      offset += length;
      return segment;
    });
  });

  protected readonly center = computed(() => {
    const index = this.active();
    const segment = index === null ? undefined : this.segments()[index];
    return segment ? { label: segment.label, value: segment.value } : { label: this.totalLabel(), value: this.total() };
  });
}
