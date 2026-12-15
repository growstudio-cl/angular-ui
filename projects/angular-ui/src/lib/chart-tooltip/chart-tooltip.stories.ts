import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiBarChart } from '../bar-chart/bar-chart';
import { UiCard } from '../card/card';
import { UiChartLegend } from '../chart-legend/chart-legend';
import { UiChartTooltip } from './chart-tooltip';

const items = [
  { label: 'Online', value: '$18,300', color: 'var(--color-chart-1)' },
  { label: 'In store', value: '$11,300', color: 'var(--color-chart-2)' },
];

const meta: Meta = {
  title: 'Charts/Chart Tooltip',
  decorators: [moduleMetadata({ imports: [UiBarChart, UiCard, UiChartLegend, UiChartTooltip] })],
};
export default meta;

const story = (attributes: string, extra = ''): StoryObj => ({
  render: () => ({
    props: { items },
    template: `<ui-chart-tooltip class="w-fit" ${attributes} [items]="items">${extra}</ui-chart-tooltip>`,
  }),
});

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const fullMonths: Record<string, string> = { Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June' };
const channels = [
  { name: 'Online', values: [12000, 18900, 14800, 17000, 12500, 19600] },
  { name: 'In store', values: [6600, 11600, 8900, 10300, 8400, 11800] },
];

const inChart = (description: string, attributes: string, props: Record<string, unknown> = {}): StoryObj => ({
  render: () => ({
    props: { months, channels, ...props },
    template: `
      <ui-card class="w-[560px]" title="Revenue by channel" description="${description}">
        <ui-chart-legend card-action [items]="channels" />
        <ui-bar-chart label="Revenue by channel" [legend]="false" ${attributes} [categories]="months" [series]="channels" />
      </ui-card>
    `,
  }),
});

export const AutoContent = inChart('Hover a month: the chart fills the tooltip', '');
export const Default = story('title="August 2026"');
export const LineIndicator = story('title="August 2026" indicator="line"');
export const NoIndicator = story('title="August 2026" indicator="none"');
export const NoHeader = story('title="August 2026" [hideHeader]="true"');
export const WithFooter = story(
  'title="August 2026"',
  `<p class="flex justify-between font-semibold text-xs text-ink pt-2 mt-2 border-t border-line">Total <span class="tabular-nums">$29,600</span></p>`,
);
export const ChartColors: StoryObj = {
  render: () => ({
    props: {
      items: [
        { label: 'Search', value: '4,820', color: 'var(--color-chart-1)' },
        { label: 'Social media', value: '3,110', color: 'var(--color-chart-2)' },
        { label: 'Direct', value: '1,890', color: 'var(--color-chart-3)' },
        { label: 'Email', value: '940', color: 'var(--color-chart-4)' },
      ],
    },
    template: `<ui-chart-tooltip class="w-fit" title="Visits by source" [items]="items" />`,
  }),
};

export const CustomFormatters = inChart(
  'Full month names and values in thousands',
  '[tooltipLabel]="label" [tooltipFormat]="value"',
  { label: (month: string) => `${fullMonths[month]} 2026`, value: (amount: number) => `$${(amount / 1000).toFixed(1)}k` },
);
