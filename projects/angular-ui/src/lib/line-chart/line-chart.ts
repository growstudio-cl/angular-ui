import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';

import { UiChartLegend } from '../chart-legend/chart-legend';
import { UiChartTooltip } from '../chart-tooltip/chart-tooltip';
import { UiCartesianChart, UiCartesianType } from '../chart/cartesian';

export type { UiCartesianSeries as UiLineSeries, UiChartCurve, UiChartTooltipContext } from '../chart/cartesian';

/** Una o varias líneas. Cada serie puede ser punteada (`dashed`) para comparar. */
@Component({
  selector: 'ui-line-chart',
  imports: [NgTemplateOutlet, UiChartLegend, UiChartTooltip],
  templateUrl: '../chart/cartesian.html',
  host: { class: 'block' },
})
export class UiLineChart extends UiCartesianChart {
  protected typeOf(): UiCartesianType {
    return 'line';
  }
}
