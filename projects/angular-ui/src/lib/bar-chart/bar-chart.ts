import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';

import { UiChartLegend } from '../chart-legend/chart-legend';
import { UiChartTooltip } from '../chart-tooltip/chart-tooltip';
import { UiCartesianChart, UiCartesianType } from '../chart/cartesian';

export type { UiCartesianSeries as UiBarSeries, UiChartTooltipContext } from '../chart/cartesian';

/** Barras agrupadas o apiladas, verticales u horizontales. */
@Component({
  selector: 'ui-bar-chart',
  imports: [NgTemplateOutlet, UiChartLegend, UiChartTooltip],
  templateUrl: '../chart/cartesian.html',
  host: { class: 'block' },
})
export class UiBarChart extends UiCartesianChart {
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');

  protected override readonly horizontal = computed(() => this.orientation() === 'horizontal');

  protected typeOf(): UiCartesianType {
    return 'bar';
  }
}
