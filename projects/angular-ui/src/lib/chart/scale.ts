export const SERIES_COLORS = ['var(--color-chart-1)', 'var(--color-chart-2)', 'var(--color-chart-3)', 'var(--color-chart-4)'] as const;

export interface UiChartSeries {
  name: string;
  values: readonly number[];
}

const compact = new Intl.NumberFormat('es-CL', { notation: 'compact', maximumFractionDigits: 1 });
const plain = new Intl.NumberFormat('es-CL', { maximumFractionDigits: 2 });

export const formatAxis = (value: number) => (Math.abs(value) >= 10000 ? compact.format(value) : plain.format(value));
export const formatNumber = (value: number) => plain.format(value);

export function ticksFor(max: number, count = 4): number[] {
  if (!(max > 0)) return [0, 1];

  const raw = max / count;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((factor) => factor * magnitude).find((candidate) => candidate >= raw)!;

  return Array.from({ length: Math.ceil(max / step) + 1 }, (_, index) => Number((index * step).toPrecision(12)));
}

export function foldSeries(series: readonly UiChartSeries[]): UiChartSeries[] {
  if (series.length <= SERIES_COLORS.length) return [...series];

  const kept = series.slice(0, SERIES_COLORS.length - 1);
  const rest = series.slice(SERIES_COLORS.length - 1);
  const length = Math.max(...rest.map((item) => item.values.length));
  const values = Array.from({ length }, (_, index) => rest.reduce((sum, item) => sum + (item.values[index] ?? 0), 0));

  return [...kept, { name: 'Otros', values }];
}

export interface ChartPoint {
  x: number;
  y: number;
}

export function linePath(points: readonly ChartPoint[], smooth: boolean): string {
  if (!points.length) return '';
  const start = `M${points[0].x} ${points[0].y}`;
  if (!smooth || points.length < 3) return start + points.slice(1).map((point) => `L${point.x} ${point.y}`).join('');

  const slopes = points.slice(1).map((point, index) => (point.y - points[index].y) / (point.x - points[index].x));
  const tangents = points.map((_, index) => {
    const before = slopes[index - 1] ?? slopes[index];
    const after = slopes[index] ?? before;
    if (before * after <= 0) return 0;
    return Math.sign(before) * Math.min(Math.abs(before + after) / 2, 3 * Math.abs(before), 3 * Math.abs(after));
  });

  return points.slice(1).reduce((path, point, index) => {
    const from = points[index];
    const third = (point.x - from.x) / 3;
    const first = `${from.x + third} ${from.y + tangents[index] * third}`;
    const second = `${point.x - third} ${point.y - tangents[index + 1] * third}`;
    return `${path}C${first} ${second} ${point.x} ${point.y}`;
  }, start);
}
