import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiCard } from '../card/card';
import { UiChartTooltip } from '../chart-tooltip/chart-tooltip';
import { UiPieChart } from './pie-chart';

const sources = [
  { label: 'Organic', value: 4500 },
  { label: 'Direct', value: 3200 },
  { label: 'Referral', value: 2100 },
  { label: 'Social', value: 1400 },
];
const browsers = [
  { label: 'Chrome', value: 6200 },
  { label: 'Safari', value: 1900 },
  { label: 'Firefox', value: 1000 },
  { label: 'Edge', value: 900 },
];
const storage = [
  { label: 'Documents', value: 42 },
  { label: 'Media', value: 28 },
  { label: 'Apps', value: 18 },
  { label: 'Other', value: 12 },
];
const plans = [
  { label: 'Enterprise', value: 340 },
  { label: 'Pro', value: 520 },
  { label: 'Starter', value: 280 },
];

const meta: Meta = {
  title: 'Charts/Pie Chart',
  decorators: [moduleMetadata({ imports: [UiCard, UiChartTooltip, UiPieChart] })],
};
export default meta;

const story = (title: string, description: string, chart: string, items: unknown, width = 360): StoryObj => ({
  render: () => ({
    props: { items, gigabytes: (value: number) => `${value} GB` },
    template: `
      <ui-card class="w-[${width}px]" title="${title}" description="${description}">
        ${chart}
      </ui-card>
    `,
  }),
});

export const Donut = story('Traffic Sources', '', `<ui-pie-chart label="Traffic Sources" legend="values" [showTotal]="false" [items]="items" />`, sources);

export const Pie = story('Browser Usage', '', `<ui-pie-chart label="Browser Usage" [innerRadius]="0" [items]="items" />`, browsers);

export const DonutWithLabel = story(
  'Storage Usage',
  '100 GB of 128 GB used',
  `<ui-pie-chart label="Storage Usage" legend="values" totalLabel="GB used" [format]="gigabytes" [items]="items" />`,
  storage,
);

export const DonutWithContent = story(
  'Storage Usage',
  'Projected content in the center',
  `
    <ui-pie-chart label="Storage Usage" legend="values" [format]="gigabytes" [items]="items">
      <div chart-center class="flex flex-col items-center">
        <span class="text-[11px] text-subtle">Free</span>
        <span class="font-semibold text-xl text-ink">28 GB</span>
      </div>
    </ui-pie-chart>
  `,
  storage,
);

export const NestedDonut: StoryObj = {
  render: () => ({
    props: {
      thisYear: [
        { label: 'Q1', value: 32 },
        { label: 'Q2', value: 28 },
        { label: 'Q3', value: 22 },
        { label: 'Q4', value: 38 },
      ],
      lastYear: [
        { label: 'Q1', value: 26 },
        { label: 'Q2', value: 24 },
        { label: 'Q3', value: 20 },
        { label: 'Q4', value: 30 },
      ],
    },
    template: `
      <ui-card class="w-[360px]" title="Revenue: This Year vs Last">
        <ui-pie-chart label="Revenue: This Year vs Last" legend="none" [showTotal]="false" [items]="thisYear" [innerItems]="lastYear" />
        <ul class="flex justify-center text-xs text-muted mt-5 gap-4">
          <li class="flex items-center gap-1.5"><span class="size-2.5 rounded-full bg-chart-1"></span>Q1</li>
          <li class="flex items-center gap-1.5"><span class="size-2.5 rounded-full bg-chart-2"></span>Q2</li>
          <li class="flex items-center gap-1.5"><span class="size-2.5 rounded-full bg-chart-3"></span>Q3</li>
          <li class="flex items-center gap-1.5"><span class="size-2.5 rounded-full bg-chart-4"></span>Q4</li>
        </ul>
        <p class="text-xs text-subtle text-center mt-2">Inner ring: last year · Outer ring: this year</p>
      </ui-card>
    `,
  }),
};

export const WithBreakdown = story(
  'Users by Plan',
  '',
  `<ui-pie-chart label="Users by Plan" legend="breakdown" [size]="140" [items]="items" />`,
  plans,
  460,
);

export const CustomTooltip: StoryObj = {
  render: () => ({
    props: { items: sources },
    template: `
      <ui-card class="w-[360px]" title="Traffic Sources" description="With a custom tooltip">
        <ui-pie-chart label="Traffic Sources" legend="values" [showTotal]="false" [items]="items" [tooltipTemplate]="tip" />
        <ng-template #tip let-data>
          <ui-chart-tooltip [title]="data.title" [items]="data.items" indicator="line">
            <p class="text-xs text-subtle pt-2 mt-2 border-t border-line">Unique visitors in December</p>
          </ui-chart-tooltip>
        </ng-template>
      </ui-card>
    `,
  }),
};
