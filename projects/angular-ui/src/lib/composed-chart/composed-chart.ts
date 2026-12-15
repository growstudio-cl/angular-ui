import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';

import { UiChartLegend } from '../chart-legend/chart-legend';
import { UiChartTooltip } from '../chart-tooltip/chart-tooltip';
import { UiCartesianChart, UiCartesianSeries, UiCartesianType } from '../chart/cartesian';

export type { UiCartesianSeries as UiComposedSeries, UiCartesianType, UiChartCurve, UiChartTooltipContext } from '../chart/cartesian';

/** Mezcla barras, líneas y áreas: cada serie elige su `type` (por defecto, barras). */
@Component({
  selector: 'ui-composed-chart',
  imports: [NgTemplateOutlet, UiChartLegend, UiChartTooltip],
  templateUrl: '../chart/cartesian.html',
  host: { class: 'block' },
})
export class UiComposedChart extends UiCartesianChart {
  protected typeOf(series: UiCartesianSeries): UiCartesianType {
    return series.type ?? 'bar';
  }
}
