import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';

import { UiChartLegend } from '../chart-legend/chart-legend';
import { UiChartTooltip } from '../chart-tooltip/chart-tooltip';
import { UiCartesianChart, UiCartesianType } from '../chart/cartesian';

export type { UiCartesianSeries as UiAreaSeries, UiChartCurve, UiChartTooltipContext } from '../chart/cartesian';

/** Líneas con relleno degradado. Con `stacked`, las áreas se apilan. */
@Component({
  selector: 'ui-area-chart',
  imports: [NgTemplateOutlet, UiChartLegend, UiChartTooltip],
  templateUrl: '../chart/cartesian.html',
  host: { class: 'block' },
})
export class UiAreaChart extends UiCartesianChart {
  protected typeOf(): UiCartesianType {
    return 'area';
  }
}
