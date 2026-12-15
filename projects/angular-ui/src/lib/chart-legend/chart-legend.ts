import { Component, computed, input } from '@angular/core';

import { seriesColor } from '../chart/scale';

export interface UiChartLegendItem {
  /** Nombre de la serie (`name`) o de la porción (`label`). */
  name?: string;
  label?: string;
  color?: string;
}

/**
 * Leyenda con puntos de color. Los gráficos la muestran solos, pero puedes sacarla al
 * encabezado de la tarjeta: `<ui-chart-legend card-action [items]="series" />` y
 * `[legend]="false"` en el gráfico. Recibe las mismas series, así que los colores coinciden.
 */
@Component({
  selector: 'ui-chart-legend',
  host: { class: 'block' },
  template: `
    <ul class="flex flex-wrap text-xs text-muted gap-x-4 gap-y-1.5" aria-hidden="true" [class]="align() === 'center' ? 'justify-center' : 'justify-end'">
      @for (entry of entries(); track $index) {
        <li class="flex items-center whitespace-nowrap gap-1.5">
          <span data-swatch class="shrink-0 size-2.5 rounded-full" [style.background]="entry.color"></span>
          {{ entry.name }}
        </li>
      }
    </ul>
  `,
})
export class UiChartLegend {
  readonly items = input.required<readonly UiChartLegendItem[]>();
  /** `end` para el encabezado de la tarjeta; `center` debajo de una torta o un radial. */
  readonly align = input<'end' | 'center'>('end');

  protected readonly entries = computed(() =>
    this.items().map((item, index) => ({ name: item.name ?? item.label ?? '', color: seriesColor(item, index) })),
  );
}
