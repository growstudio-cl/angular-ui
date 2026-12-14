import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiCard } from '../card/card';
import { UiChart } from './chart';
import { UiDonutChart } from './donut-chart';

const months = ['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const money = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' });
const format = (value: number) => money.format(value);

const sales = [{ name: 'Ventas', values: [1850000, 2120000, 1940000, 2580000, 3210000, 4050000] }];
const channels = [
  { name: 'Tienda online', values: [1200000, 1390000, 1280000, 1700000, 2150000, 2760000] },
  { name: 'Marketplace', values: [650000, 730000, 660000, 880000, 1060000, 1290000] },
];
const origins = [
  { label: 'Búsqueda', value: 4820 },
  { label: 'Redes sociales', value: 3110 },
  { label: 'Directo', value: 1890 },
  { label: 'Correo', value: 940 },
];

const meta: Meta = {
  title: 'Datos/Chart',
  decorators: [moduleMetadata({ imports: [UiCard, UiChart, UiDonutChart] })],
};
export default meta;

const chart = (title: string, attributes: string, series: unknown): StoryObj => ({
  render: () => ({
    props: { months, series, format },
    template: `
      <ui-card class="w-[560px]" title="${title}" description="Julio a diciembre de 2026">
        <ui-chart ${attributes} label="${title}" [categories]="months" [series]="series" [format]="format" />
        <div card-footer class="flex flex-col w-full text-[13px] gap-1">
          <p class="flex items-center font-semibold gap-1.5">Subió 26% este mes <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 7-8.5 8.5-5-5L2 17M16 7h6v6" /></svg></p>
          <p class="text-subtle">Comparado con noviembre.</p>
        </div>
      </ui-card>
    `,
  }),
});

export const Barras = chart('Ventas', 'type="bar"', sales);
export const BarrasAgrupadas = chart('Ventas por canal', 'type="bar"', channels);
export const BarrasApiladas = chart('Ventas apiladas', 'type="bar" [stacked]="true"', channels);
export const Linea = chart('Canales', 'type="line"', channels);
export const LineaConPuntos = chart('Canales con puntos', 'type="line" curve="linear" [dots]="true"', channels);
export const Area = chart('Ventas acumuladas', 'type="area"', sales);
export const ConEjeVertical = chart('Ventas con eje', 'type="bar" [yAxis]="true"', sales);

export const Dona: StoryObj = {
  render: () => ({
    props: { origins },
    template: `
      <ui-card class="w-[520px]" title="Visitas por origen" description="Diciembre de 2026">
        <ui-donut-chart label="Visitas por origen" totalLabel="Visitas" [items]="origins" />
      </ui-card>
    `,
  }),
};
