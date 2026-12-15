import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiCard } from '../card/card';
import { UiChartLegend } from '../chart-legend/chart-legend';
import { UiChart } from './chart';
import { UiDonutChart } from './donut-chart';

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const format = (value: number) => money.format(value);

const sales = [{ name: 'Sales', values: [18500, 21200, 19400, 25800, 32100, 40500] }];
const channels = [
  { name: 'Online store', values: [12000, 13900, 12800, 17000, 21500, 27600] },
  { name: 'Marketplace', values: [6500, 7300, 6600, 8800, 10600, 12900] },
];
const origins = [
  { label: 'Search', value: 4820 },
  { label: 'Social media', value: 3110 },
  { label: 'Direct', value: 1890 },
  { label: 'Email', value: 940 },
];

const meta: Meta = {
  title: 'Charts/Chart',
  decorators: [moduleMetadata({ imports: [UiCard, UiChart, UiChartLegend, UiDonutChart] })],
};
export default meta;

const chart = (title: string, attributes: string, series: unknown): StoryObj => ({
  render: () => ({
    props: { months, series, format },
    template: `
      <ui-card class="w-[560px]" title="${title}" description="July to December 2026">
        ${Array.isArray(series) && series.length > 1 ? '<ui-chart-legend card-action [items]="series" />' : ''}
        <ui-chart ${attributes} label="${title}" [legend]="false" [categories]="months" [series]="series" [format]="format" />
        <div card-footer class="flex flex-col w-full text-[13px] gap-1">
          <p class="flex items-center font-semibold gap-1.5">Up 26% this month <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 7-8.5 8.5-5-5L2 17M16 7h6v6" /></svg></p>
          <p class="text-subtle">Compared to November.</p>
        </div>
      </ui-card>
    `,
  }),
});

export const Bars = chart('Sales', 'type="bar"', sales);
export const GroupedBars = chart('Sales by channel', 'type="bar"', channels);
export const StackedBars = chart('Stacked sales', 'type="bar" [stacked]="true"', channels);
export const Line = chart('Channels', 'type="line"', channels);
export const LineWithDots = chart('Channels with dots', 'type="line" curve="linear" [dots]="true"', channels);
export const Area = chart('Cumulative sales', 'type="area"', sales);
export const WithYAxis = chart('Sales with axis', 'type="bar" [yAxis]="true"', sales);

export const Donut: StoryObj = {
  render: () => ({
    props: { origins },
    template: `
      <ui-card class="w-[520px]" title="Visits by source" description="December 2026">
        <ui-donut-chart label="Visits by source" totalLabel="Visits" [items]="origins" />
      </ui-card>
    `,
  }),
};
