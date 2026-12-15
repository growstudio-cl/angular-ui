import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiCard } from '../card/card';
import { UiChartFilter } from '../chart-filter/chart-filter';
import { UiChartLegend } from '../chart-legend/chart-legend';
import { UiChartTooltip } from '../chart-tooltip/chart-tooltip';
import { UiBarChart } from './bar-chart';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const format = (value: number) => money.format(value);

const revenue = [{ name: 'Revenue', values: [18600, 30500, 23700, 27300, 20900, 31400, 34800, 29600] }];
const channels = [
  { name: 'Online', values: [12000, 18900, 14800, 17000, 12500, 19600, 22100, 18300] },
  { name: 'In store', values: [6600, 11600, 8900, 10300, 8400, 11800, 12700, 11300] },
];
const comparison = [
  { name: 'This year', values: [18600, 30500, 23700, 27300, 20900, 31400, 34800, 29600] },
  { name: 'Last year', values: [15200, 22800, 21000, 24100, 19300, 26000, 27500, 26200], color: 'var(--color-line-strong)' },
];
const products = ['Sneakers', 'Backpacks', 'Jackets', 'Caps', 'Socks'];
const sold = [{ name: 'Units', values: [1240, 980, 760, 540, 310] }];
const soldByChannel = [
  { name: 'Online', values: [820, 610, 480, 390, 180] },
  { name: 'In store', values: [420, 370, 280, 150, 130] },
];

const meta: Meta = {
  title: 'Charts/Bar Chart',
  decorators: [moduleMetadata({ imports: [UiCard, UiChartFilter, UiChartLegend, UiBarChart, UiChartTooltip] })],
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

export const Default: StoryObj = {
  render: () => ({
    props: {
      range: '8M',
      ranges: [
        { value: '8M', label: '8 months' },
        { value: '1Y', label: '1 year' },
      ],
      data: {
        '8M': { categories: months, series: revenue },
        '1Y': {
          categories: [...months, 'Sep', 'Oct', 'Nov', 'Dec'],
          series: [{ name: 'Revenue', values: [...revenue[0].values, 33100, 36900, 41200, 45800] }],
        },
      },
      format,
    },
    template: `
      <ui-card class="w-[560px]" title="Revenue" description="2026">
        <ui-chart-filter card-action label="Range" [options]="ranges" [(value)]="range" />
        <ui-bar-chart label="Revenue" [categories]="data[range].categories" [series]="data[range].series" [format]="format" />
      </ui-card>
    `,
  }),
};

export const Grouped = story(
  'Revenue by channel',
  'January to August 2026',
  `<ui-bar-chart label="Revenue by channel" [categories]="months" [series]="series" [format]="format" />`,
  { months, series: channels },
);

export const Stacked = story(
  'Revenue by channel',
  'Stacked, January to August 2026',
  `<ui-bar-chart label="Revenue by channel" [categories]="months" [series]="series" [format]="format" [stacked]="true" />`,
  { months, series: channels },
);

export const Horizontal = story(
  'Best sellers',
  'Units sold in August',
  `<ui-bar-chart label="Best sellers" orientation="horizontal" [height]="220" [categories]="products" [series]="series" />`,
  { products, series: sold },
);

export const HorizontalStacked = story(
  'Best sellers by channel',
  'Units sold in August',
  `<ui-bar-chart label="Best sellers by channel" orientation="horizontal" [stacked]="true" [height]="220" [categories]="products" [series]="series" />`,
  { products, series: soldByChannel },
);

export const Comparison = story(
  'Year over year',
  'This year compared to last year',
  `<ui-bar-chart label="Year over year" [categories]="months" [series]="series" [format]="format" />`,
  { months, series: comparison },
);

export const KpiWithBarChart: StoryObj = {
  name: 'KPI With Bar Chart',
  render: () => ({
    props: { months, series: revenue, format },
    template: `
      <ui-card class="w-[320px]">
        <div class="flex flex-col gap-1">
          <p class="text-[13px] text-subtle">Revenue</p>
          <p class="flex items-baseline font-semibold text-2xl text-ink tracking-tight gap-2">$216,800 <span class="font-medium text-xs text-success-ink">+12.4%</span></p>
        </div>
        <ui-bar-chart class="mt-4" label="Revenue" [sparkline]="true" [height]="72" [categories]="months" [series]="series" [format]="format" />
      </ui-card>
    `,
  }),
};

export const CustomTooltip: StoryObj = {
  render: () => ({
    props: { months, series: channels, format },
    template: `
      <ui-card class="w-[560px]" title="Revenue by channel" description="With a custom tooltip">
        <ui-chart-legend card-action [items]="series" />
        <ui-bar-chart label="Revenue by channel" [legend]="false" [stacked]="true" [categories]="months" [series]="series" [format]="format" [tooltipTemplate]="tip" />
        <ng-template #tip let-data>
          <ui-chart-tooltip [title]="data.title + ' 2026'" [items]="data.items" indicator="line">
            <p class="flex justify-between font-semibold text-xs text-ink pt-2 mt-2 border-t border-line">
              Total <span class="tabular-nums">{{ format(series[0].values[data.index] + series[1].values[data.index]) }}</span>
            </p>
          </ui-chart-tooltip>
        </ng-template>
      </ui-card>
    `,
  }),
};
