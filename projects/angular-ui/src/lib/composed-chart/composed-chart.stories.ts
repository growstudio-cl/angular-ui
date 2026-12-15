import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiCard } from '../card/card';
import { UiChartLegend } from '../chart-legend/chart-legend';
import { UiComposedChart } from './composed-chart';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const format = (value: number) => money.format(value);

const revenue = [18600, 30500, 23700, 27300, 20900, 31400, 34800, 29600];
const target = [22000, 24000, 25000, 26000, 27000, 28000, 30000, 31000];

const meta: Meta = {
  title: 'Charts/Composed Chart',
  decorators: [moduleMetadata({ imports: [UiCard, UiChartLegend, UiComposedChart] })],
};
export default meta;

const story = (title: string, description: string, series: unknown, attributes = ''): StoryObj => ({
  render: () => ({
    props: { months, series, format, count: (value: number) => value.toLocaleString('en-US'), percent: (value: number) => `${Math.round(value)}%` },
    template: `
      <ui-card class="w-[560px]" title="${title}" description="${description}">
        <ui-chart-legend card-action [items]="series" />
        <ui-composed-chart label="${title}" [legend]="false" [categories]="months" [series]="series" ${attributes.includes('[format]') ? '' : '[format]="format"'} ${attributes} />
      </ui-card>
    `,
  }),
});

export const Default = story(
  'Revenue & Orders',
  'Orders use the axis on the right',
  [
    { name: 'Revenue', values: revenue, color: 'var(--color-chart-2)' },
    { name: 'Orders', values: [310, 480, 390, 520, 360, 560, 610, 540], type: 'line', axis: 'right', color: 'var(--color-chart-1)' },
  ],
  '[formatRight]="count"',
);

export const BarWithLine = story('Revenue against target', 'January to August 2026', [
  { name: 'Revenue', values: revenue },
  { name: 'Target', values: target, type: 'line', dashed: true, color: 'var(--color-chart-3)' },
]);

export const StackedBarWithLine = story(
  'Revenue by channel',
  'Stacked bars with the target as a line',
  [
    { name: 'Online', values: [12000, 18900, 14800, 17000, 12500, 19600, 22100, 18300] },
    { name: 'In store', values: [6600, 11600, 8900, 10300, 8400, 11800, 12700, 11300] },
    { name: 'Target', values: target, type: 'line', color: 'var(--color-chart-3)' },
  ],
  '[stacked]="true"',
);

export const AreaWithLine = story('Forecast', 'Actual revenue against the forecast', [
  { name: 'Forecast', values: [20000, 23000, 24500, 26500, 27500, 29500, 32000, 33500], type: 'area', color: 'var(--color-chart-3)' },
  { name: 'Revenue', values: revenue, type: 'line' },
]);

export const BarWithArea = story('Orders and revenue', 'Bars for orders, area for revenue', [
  { name: 'Revenue', values: revenue, type: 'area' },
  { name: 'Average', values: [21000, 23000, 23500, 24500, 24000, 26000, 27500, 28000], color: 'var(--color-chart-3)' },
]);

export const MultiType = story(
  'Site Analytics',
  'Bounce rate uses the axis on the right',
  [
    { name: 'Page Views', values: [8200, 11500, 9800, 14400, 12100, 16800, 15200, 18400], type: 'area', color: 'var(--color-chart-2)' },
    { name: 'Users', values: [3100, 4400, 3700, 5500, 4700, 6500, 5900, 7100], color: 'var(--color-chart-4)' },
    { name: 'Bounce Rate', values: [42, 38, 40, 35, 37, 32, 34, 30], type: 'line', axis: 'right', color: 'var(--color-chart-1)' },
  ],
  '[dots]="true" [formatRight]="percent" [format]="count"',
);
