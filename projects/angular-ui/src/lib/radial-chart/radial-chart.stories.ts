import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiCard } from '../card/card';
import { UiRadialChart } from './radial-chart';

const meta: Meta = {
  title: 'Charts/Radial Chart',
  decorators: [moduleMetadata({ imports: [UiCard, UiRadialChart] })],
};
export default meta;

export const Default: StoryObj = {
  render: () => ({
    props: {
      items: [
        { label: 'Calories', value: 1623, max: 2000 },
        { label: 'Steps', value: 8328, max: 10000 },
        { label: 'Exercise', value: 25, max: 120 },
      ],
      kcal: (value: number) => `${value.toLocaleString('en-US')} kcal`,
    },
    template: `
      <ui-card class="w-[380px]" title="Energy Activity">
        <dl class="flex flex-col text-[13px] gap-2.5">
          <div><dt class="text-subtle">Calories</dt><dd class="font-semibold text-ink">1,623/2,000 kcal</dd></div>
          <div><dt class="text-subtle">Steps</dt><dd class="font-semibold text-ink">8,328/10,000 steps</dd></div>
          <div><dt class="text-subtle">Exercise</dt><dd class="font-semibold text-ink">25/120 min</dd></div>
        </dl>
        <ui-radial-chart class="mt-4" label="Energy Activity" [legend]="false" [items]="items" />
      </ui-card>
    `,
  }),
};

export const Gauge: StoryObj = {
  render: () => ({
    props: { items: [{ label: 'Active Users', value: 1358, max: 2500 }], count: (value: number) => value.toLocaleString('en-US') },
    template: `
      <ui-card class="w-[280px]" title="Activity">
        <ui-radial-chart label="Activity" variant="gauge" [size]="170" [format]="count" [items]="items" />
      </ui-card>
    `,
  }),
};

export const ProgressRing: StoryObj = {
  render: () => ({
    props: { items: [{ label: '7,452 / 10,000', value: 7452, max: 10000 }] },
    template: `
      <ui-card class="w-[300px]" title="Daily Steps">
        <ui-radial-chart label="Daily Steps" [size]="190" [thickness]="5" [items]="items" />
      </ui-card>
    `,
  }),
};

export const GaugeGrid: StoryObj = {
  render: () => ({
    props: {
      metrics: [
        { title: 'Conversion', value: 75, color: 'var(--color-chart-3)' },
        { title: 'Engagement', value: 75, color: 'var(--color-chart-1)' },
        { title: 'Bounce Rate', value: 35, color: 'var(--color-chart-2)' },
        { title: 'Errors', value: 90, color: 'var(--color-danger)' },
      ],
    },
    template: `
      <div class="grid grid-cols-2 w-[640px] gap-3">
        @for (metric of metrics; track metric.title) {
          <ui-card size="sm">
            <p class="font-semibold text-[13px] text-ink">{{ metric.title }}</p>
            <ui-radial-chart [label]="metric.title" variant="gauge" [size]="100" [thickness]="8" [items]="[{ label: metric.title, value: metric.value, color: metric.color }]">
              <span chart-center class="font-semibold text-base text-ink">{{ metric.value }}%</span>
            </ui-radial-chart>
          </ui-card>
        }
      </div>
    `,
  }),
};

export const WithLegend: StoryObj = {
  render: () => ({
    props: {
      items: [
        { label: 'Documents', value: 42, max: 64 },
        { label: 'Media', value: 28, max: 40 },
        { label: 'System', value: 18, max: 24 },
      ],
      gigabytes: (value: number) => `${value} GB`,
    },
    template: `
      <ui-card class="w-[360px]" title="Storage Breakdown" description="88 GB of 128 GB used">
        <ui-radial-chart label="Storage Breakdown" [format]="gigabytes" [items]="items">
          <div chart-center class="flex flex-col items-center">
            <span class="font-semibold text-xl text-ink">88</span>
            <span class="text-[11px] text-subtle">GB used</span>
          </div>
        </ui-radial-chart>
      </ui-card>
    `,
  }),
};
