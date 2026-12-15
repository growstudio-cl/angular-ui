import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiCard } from '../card/card';
import { UiChartLegend } from '../chart-legend/chart-legend';
import { UiChartTooltip } from '../chart-tooltip/chart-tooltip';
import { UiAreaChart } from './area-chart';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const format = (value: number) => money.format(value);

const revenue = [{ name: 'Revenue', values: [18600, 20500, 19700, 23300, 26900, 25400, 28800, 31600, 30200, 34800, 38100, 42600] }];
const plans = [
  { name: 'Pro', values: [9800, 10900, 10400, 12800, 14900, 14100, 16200, 17800, 17100, 19900, 21800, 24400] },
  { name: 'Team', values: [5600, 6100, 5900, 6800, 7900, 7400, 8300, 9200, 8800, 10100, 11200, 12600] },
  { name: 'Starter', values: [3200, 3500, 3400, 3700, 4100, 3900, 4300, 4600, 4300, 4800, 5100, 5600] },
];

const meta: Meta = {
  title: 'Charts/Area Chart',
  decorators: [moduleMetadata({ imports: [UiCard, UiChartLegend, UiAreaChart, UiChartTooltip] })],
};
export default meta;

/** La leyenda va en el encabezado de la tarjeta, a la derecha del título. */
const withLegend = (chart: string, series: unknown) =>
  Array.isArray(series) && series.length > 1
    ? `<ui-chart-legend card-action [items]="series" />${chart.replace(/<ui-([\w-]+)-chart /, '<ui-$1-chart [legend]="false" ')}`
    : chart;

const story = (title: string, description: string, chart: string, props: Record<string, unknown>): StoryObj => ({
  render: () => ({
    props: { months, format, ...props },
    template: `
      <ui-card class="w-[560px]" title="${title}" description="${description}">
        ${withLegend(chart, props['series'])}
      </ui-card>
    `,
  }),
});

export const Default = story(
  'Revenue',
  'Last 12 months',
  `<ui-area-chart label="Revenue" [categories]="months" [series]="series" [format]="format" />`,
  { series: revenue },
);

export const MultiArea = story(
  'Revenue by plan',
  'Last 12 months',
  `<ui-area-chart label="Revenue by plan" [categories]="months" [series]="series" [format]="format" />`,
  { series: plans },
);

export const Stacked = story(
  'Revenue by plan',
  'Stacked, last 12 months',
  `<ui-area-chart label="Revenue by plan" [stacked]="true" [categories]="months" [series]="series" [format]="format" />`,
  { series: plans },
);

export const Linear = story(
  'Revenue',
  'Straight lines with dots',
  `<ui-area-chart label="Revenue" curve="linear" [dots]="true" [categories]="months" [series]="series" [format]="format" />`,
  { series: revenue },
);

export const KpiWithAreaChart: StoryObj = {
  name: 'KPI With Area Chart',
  render: () => ({
    props: { months, series: revenue, format },
    template: `
      <ui-card class="w-[320px]">
        <div class="flex flex-col gap-1">
          <p class="text-[13px] text-subtle">Monthly recurring revenue</p>
          <p class="flex items-baseline font-semibold text-2xl text-ink tracking-tight gap-2">$42,600 <span class="font-medium text-xs text-success-ink">+11.8%</span></p>
        </div>
        <ui-area-chart class="mt-4" label="Monthly recurring revenue" [sparkline]="true" [height]="80" [categories]="months" [series]="series" [format]="format" />
      </ui-card>
    `,
  }),
};

export const Sparkline: StoryObj = {
  render: () => ({
    props: { months, plans, format },
    template: `
      <ui-card class="w-[560px]" title="Plans" description="Revenue per plan, last 12 months">
        <ul class="flex flex-col gap-4">
          @for (plan of plans; track plan.name; let index = $index) {
            <li class="flex items-center gap-4">
              <span class="flex-1 font-medium text-[13px] text-ink">{{ plan.name }}</span>
              <span class="font-semibold text-[13px] text-ink tabular-nums">{{ format(plan.values[11]) }}</span>
              <ui-area-chart class="w-32" [label]="plan.name" [sparkline]="true" [height]="36" [categories]="months" [series]="[{ name: plan.name, values: plan.values, color: 'var(--color-chart-' + (index + 1) + ')' }]" [format]="format" />
            </li>
          }
        </ul>
      </ui-card>
    `,
  }),
};

export const CustomTooltip: StoryObj = {
  render: () => ({
    props: { months, series: plans, format },
    template: `
      <ui-card class="w-[560px]" title="Revenue by plan" description="The tooltip adds the total">
        <ui-chart-legend card-action [items]="series" />
        <ui-area-chart label="Revenue by plan" [legend]="false" [stacked]="true" [categories]="months" [series]="series" [format]="format" [tooltipTemplate]="tip" />
        <ng-template #tip let-data>
          <ui-chart-tooltip [title]="data.title" [items]="data.items">
            <p class="flex justify-between font-semibold text-xs text-ink pt-2 mt-2 border-t border-line">
              Total <span class="tabular-nums">{{ format(series[0].values[data.index] + series[1].values[data.index] + series[2].values[data.index]) }}</span>
            </p>
          </ui-chart-tooltip>
        </ng-template>
      </ui-card>
    `,
  }),
};
