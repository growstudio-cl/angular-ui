export const SERIES_COLORS = ['var(--color-chart-1)', 'var(--color-chart-2)', 'var(--color-chart-3)', 'var(--color-chart-4)'] as const;

export interface UiChartSeries {
  name: string;
  values: readonly number[];
  /** Color propio de la serie (por ejemplo `var(--color-chart-3)`). Si falta, se usa la paleta en orden. */
  color?: string;
}

export const seriesColor = (item: { color?: string }, index: number) => item.color ?? SERIES_COLORS[index % SERIES_COLORS.length];

const formatters = new Map<string, Intl.NumberFormat>();

function formatter(locale: string, compact: boolean): Intl.NumberFormat {
  const key = `${locale}|${compact}`;
  if (!formatters.has(key)) {
    formatters.set(key, new Intl.NumberFormat(locale, compact ? { notation: 'compact', maximumFractionDigits: 1 } : { maximumFractionDigits: 2 }));
  }
  return formatters.get(key)!;
}

export const formatAxis = (value: number, locale: string) => formatter(locale, Math.abs(value) >= 1000).format(value);
export const numberFormat = (locale: string) => (value: number) => formatter(locale, false).format(value);

export function ticksFor(max: number, count = 4): number[] {
  if (!(max > 0)) return [0, 1];

  const raw = max / count;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((factor) => factor * magnitude).find((candidate) => candidate >= raw)!;

  return Array.from({ length: Math.ceil(max / step) + 1 }, (_, index) => Number((index * step).toPrecision(12)));
}

export function foldSeries<T extends UiChartSeries>(series: readonly T[], othersLabel: string): T[] {
  if (series.length <= SERIES_COLORS.length) return [...series];

  const kept = series.slice(0, SERIES_COLORS.length - 1);
  const rest = series.slice(SERIES_COLORS.length - 1);
  const length = Math.max(...rest.map((item) => item.values.length));
  const values = Array.from({ length }, (_, index) => rest.reduce((sum, item) => sum + (item.values[index] ?? 0), 0));

  // "Otros" hereda el tipo de la primera serie agrupada, pero no su color.
  return [...kept, { ...rest[0], name: othersLabel, values, color: undefined }];
}

const round = (value: number) => Math.round(value * 1000) / 1000;

/** Punto en coordenadas polares: el ángulo 0 apunta hacia arriba y crece en sentido horario. */
export function polar(cx: number, cy: number, radius: number, angle: number): [number, number] {
  const radians = ((angle - 90) * Math.PI) / 180;
  return [round(cx + radius * Math.cos(radians)), round(cy + radius * Math.sin(radians))];
}

/** Arco abierto, para dibujarlo con trazo (anillos y medidores). */
export function arcLine(cx: number, cy: number, radius: number, start: number, end: number): string {
  const stop = Math.min(end, start + 359.99);
  const [x0, y0] = polar(cx, cy, radius, start);
  const [x1, y1] = polar(cx, cy, radius, stop);
  return `M${x0} ${y0}A${radius} ${radius} 0 ${stop - start > 180 ? 1 : 0} 1 ${x1} ${y1}`;
}

/** Sector relleno: una porción de torta, o de dona si `inner` es mayor que 0. */
export function arcPath(cx: number, cy: number, outer: number, inner: number, start: number, end: number): string {
  const stop = Math.min(end, start + 359.99);
  const large = stop - start > 180 ? 1 : 0;
  const outside = arcLine(cx, cy, outer, start, stop);
  if (inner <= 0) return `${outside}L${cx} ${cy}Z`;

  const [x2, y2] = polar(cx, cy, inner, stop);
  const [x3, y3] = polar(cx, cy, inner, start);
  return `${outside}L${x2} ${y2}A${inner} ${inner} 0 ${large} 0 ${x3} ${y3}Z`;
}

export type UiChartCurve = 'smooth' | 'linear' | 'step';

export function curvePath(points: readonly ChartPoint[], curve: UiChartCurve): string {
  if (curve !== 'step' || points.length < 2) return linePath(points, curve === 'smooth');

  return points.slice(1).reduce((path, point, index) => {
    const middle = round((points[index].x + point.x) / 2);
    return `${path}H${middle}V${point.y}H${point.x}`;
  }, `M${points[0].x} ${points[0].y}`);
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
