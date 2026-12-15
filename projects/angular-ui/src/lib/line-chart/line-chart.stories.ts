import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiCard } from '../card/card';
import { UiChartFilter } from '../chart-filter/chart-filter';
import { UiChartLegend } from '../chart-legend/chart-legend';
import { UiChartTooltip } from '../chart-tooltip/chart-tooltip';
import { UiLineChart } from './line-chart';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const format = (value: number) => money.format(value);

const portfolio = [{ name: 'Portfolio', values: [24800, 26100, 25300, 27900, 29400, 28700, 31200, 33800, 32900, 35100, 37600, 39400] }];
const traffic = [
  { name: 'Search', values: [1420, 1630, 1580, 1890, 2140, 1720, 1510] },
  { name: 'Social', values: [860, 940, 1210, 1080, 1360, 1590, 1440] },
  { name: 'Direct', values: [520, 610, 580, 700, 760, 640, 590] },
];
const colors = [
  { name: 'Desktop', values: [1420, 1630, 1580, 1890, 2140, 1720, 1510], color: 'var(--color-chart-4)' },
  { name: 'Mobile', values: [860, 940, 1210, 1080, 1360, 1590, 1440], color: 'var(--color-chart-3)' },
];
const dashed = [
  { name: 'This week', values: [1420, 1630, 1580, 1890, 2140, 1720, 1510] },
  { name: 'Last week', values: [1210, 1380, 1490, 1520, 1740, 1610, 1390], dashed: true, color: 'var(--color-faint)' },
];

const meta: Meta = {
  title: 'Charts/Line Chart',
  decorators: [moduleMetadata({ imports: [UiCard, UiChartFilter, UiChartLegend, UiChartTooltip, UiLineChart] })],
};
export default meta;

/** La leyenda va en el encabezado de la tarjeta, a la derecha del título. */
const withLegend = (chart: string, series: unknown) =>
  Array.isArray(series) && series.length > 1
    ? `<ui-chart-legend card-action [items]="series" />${chart.replace(/<ui-([\w-]+)-chart /, '<ui-$1-chart [legend]="false" ')}`
    : chart;

const story = (title: string, description: string, chart: string, props: Record<string, unknown>): StoryObj => ({
  render: () => ({
    props: { format, ...props },
    template: `
      <ui-card class="w-[560px]" title="${title}" description="${description}">
        ${withLegend(chart, props['series'])}
      </ui-card>
    `,
  }),
});

const portfolioRanges = {
  '1W': { categories: days, values: [37900, 38400, 38100, 38900, 39300, 39000, 39400] },
  '1M': { categories: ['Nov 1', 'Nov 5', 'Nov 10', 'Nov 15', 'Nov 20', 'Nov 25', 'Nov 30'], values: [35100, 35800, 36400, 35900, 37200, 38100, 39400] },
  '3M': { categories: ['Sep', 'Sep 15', 'Oct', 'Oct 15', 'Nov', 'Nov 15', 'Dec'], values: [32900, 33600, 35100, 34200, 36800, 37600, 39400] },
  '1Y': { categories: months, values: portfolio[0].values },
};

export const Portfolio: StoryObj = {
  render: () => ({
    props: {
      range: '1Y',
      ranges: Object.keys(portfolioRanges),
      data: Object.fromEntries(
        Object.entries(portfolioRanges).map(([range, { categories, values }]) => [range, { categories, series: [{ name: 'Portfolio', values }] }]),
      ),
      format,
    },
    template: `
      <ui-card class="w-[520px]" title="Portfolio">
        <ui-chart-filter card-action label="Range" [options]="ranges" [(value)]="range" />
        <div class="flex flex-col gap-0.5">
          <p class="text-xs text-subtle">Total balance</p>
          <p class="font-semibold text-3xl text-ink tracking-tight">$39,400.00</p>
          <p class="text-xs text-success-ink">$1,512.40 (3.99%)</p>
        </div>
        <ui-line-chart class="mt-4" label="Portfolio" [height]="180" [xAxis]="false" [yAxis]="false" [grid]="false" [categories]="data[range].categories" [series]="data[range].series" [format]="format" />
      </ui-card>
    `,
  }),
};

export const TrafficSource = story(
  'Traffic by source',
  'Visits this week',
  `<ui-line-chart label="Traffic by source" [categories]="days" [series]="series" />`,
  { days, series: traffic },
);

export const MultiLineChartColors = story(
  'Visits by device',
  'Each series picks its own color',
  `<ui-line-chart label="Visits by device" [categories]="days" [series]="series" />`,
  { days, series: colors },
);

export const WithDots = story(
  'Traffic by source',
  'Straight lines with dots',
  `<ui-line-chart label="Traffic by source" curve="linear" [dots]="true" [categories]="days" [series]="series" />`,
  { days, series: traffic },
);

export const Step = story(
  'Portfolio value',
  'Step curve',
  `<ui-line-chart label="Portfolio value" curve="step" [categories]="months" [series]="series" [format]="format" />`,
  { months, series: portfolio },
);

export const DashedComparison = story(
  'Visits',
  'This week against the last one',
  `<ui-line-chart label="Visits" [categories]="days" [series]="series" />`,
  { days, series: dashed },
);

export const Sparkline: StoryObj = {
  render: () => ({
    props: { months, series: portfolio, format },
    template: `
      <ui-card class="w-[320px]">
        <div class="flex items-center gap-4">
          <div class="flex flex-col flex-1 gap-1">
            <p class="text-[13px] text-subtle">Portfolio</p>
            <p class="font-semibold text-2xl text-ink tracking-tight">$39,400</p>
            <p class="font-medium text-xs text-success-ink">+58.9% this year</p>
          </div>
          <ui-line-chart class="w-32" label="Portfolio" [sparkline]="true" [height]="56" [categories]="months" [series]="series" [format]="format" />
        </div>
      </ui-card>
    `,
  }),
};

export const StatsWithChart: StoryObj = {
  render: () => ({
    props: { days, series: traffic },
    template: `
      <ui-card class="w-[560px]" title="Traffic" description="Visits this week">
        <div class="grid grid-cols-3 mb-6 gap-4">
          <div><p class="text-xs text-subtle">Search</p><p class="font-semibold text-lg text-ink">11,590</p></div>
          <div><p class="text-xs text-subtle">Social</p><p class="font-semibold text-lg text-ink">8,480</p></div>
          <div><p class="text-xs text-subtle">Direct</p><p class="font-semibold text-lg text-ink">4,400</p></div>
        </div>
        <ui-line-chart label="Traffic by source" [height]="200" [legend]="false" [categories]="days" [series]="series" />
      </ui-card>
    `,
  }),
};

export const KpiWithChart: StoryObj = {
  name: 'KPI With Chart',
  render: () => ({
    props: { days, series: [traffic[0]] },
    template: `
      <ui-card class="w-[360px]">
        <div class="flex items-start justify-between">
          <div class="flex flex-col gap-1">
            <p class="text-[13px] text-subtle">Search visits</p>
            <p class="font-semibold text-2xl text-ink tracking-tight">11,590</p>
          </div>
          <span class="font-medium text-xs text-success-ink px-2 py-0.5 rounded-full bg-success-soft">+8.2%</span>
        </div>
        <ui-line-chart class="mt-4" label="Search visits" [height]="120" [yAxis]="false" [grid]="false" [categories]="days" [series]="series" />
      </ui-card>
    `,
  }),
};

export const WithCustomTooltip: StoryObj = {
  render: () => ({
    props: { days, series: dashed },
    template: `
      <ui-card class="w-[560px]" title="Visits" description="The tooltip shows the change against last week">
        <ui-chart-legend card-action [items]="series" />
        <ui-line-chart label="Visits" [legend]="false" [categories]="days" [series]="series" [tooltipTemplate]="tip" />
        <ng-template #tip let-data>
          <ui-chart-tooltip [title]="data.title" [items]="data.items" indicator="line">
            <p class="font-semibold text-xs text-success-ink pt-2 mt-2 border-t border-line">
              {{ series[0].values[data.index] >= series[1].values[data.index] ? '+' : '' }}{{ series[0].values[data.index] - series[1].values[data.index] }} visits
            </p>
          </ui-chart-tooltip>
        </ng-template>
      </ui-card>
    `,
  }),
};
