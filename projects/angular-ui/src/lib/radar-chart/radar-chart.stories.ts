import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiCard } from '../card/card';
import { UiChartLegend } from '../chart-legend/chart-legend';
import { UiRadarChart } from './radar-chart';

const skills = ['Speed', 'Design', 'Support', 'Price', 'Features', 'Reliability'];
const product = [{ name: 'Our product', values: [86, 72, 94, 61, 78, 90] }];
const comparison = [
  { name: 'Our product', values: [86, 72, 94, 61, 78, 90] },
  { name: 'Competitor', values: [64, 88, 58, 80, 70, 66] },
];

const meta: Meta = {
  title: 'Charts/Radar Chart',
  decorators: [moduleMetadata({ imports: [UiCard, UiChartLegend, UiRadarChart] })],
};
export default meta;

/** La leyenda va en el encabezado de la tarjeta, a la derecha del título. */
const withLegend = (chart: string, series: unknown) =>
  Array.isArray(series) && series.length > 1
    ? `<ui-chart-legend card-action [items]="series" />${chart.replace(/<ui-([\w-]+)-chart /, '<ui-$1-chart [legend]="false" ')}`
    : chart;

const story = (title: string, description: string, attributes: string, series: unknown): StoryObj => ({
  render: () => ({
    props: { skills, series },
    template: `
      <ui-card class="w-[420px]" title="${title}" description="${description}">
        ${withLegend(`<ui-radar-chart label="${title}" ${attributes} [categories]="skills" [series]="series" />`, series)}
      </ui-card>
    `,
  }),
});

export const Default = story('Customer ratings', 'Score out of 100', '', product);
export const DotsOnly = story('Customer ratings', 'Dots without fill', '[fill]="false" [dots]="true"', product);
export const WithRadiusAxis = story('Customer ratings', 'With the value of each ring', '[radiusAxis]="true"', product);
export const CircleGrid = story('Customer ratings', 'Circular grid', 'grid="circle"', product);
export const MultiSeries = story('Ratings by region', 'Score out of 100', '', [
  { name: 'North', values: [86, 72, 94, 61, 78, 90] },
  { name: 'Center', values: [70, 84, 76, 72, 88, 74] },
  { name: 'South', values: [58, 66, 82, 90, 64, 80] },
]);
export const Comparison = story('Us against the competition', 'Score out of 100', '[dots]="true"', comparison);
