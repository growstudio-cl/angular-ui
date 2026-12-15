import { computed, Directive, inject, input, signal, TemplateRef } from '@angular/core';

import { UiChartTooltipIndicator, UiChartTooltipItem } from '../chart-tooltip/chart-tooltip';
import { UI_MESSAGES } from '../i18n/messages';
import { curvePath, foldSeries, formatAxis, numberFormat, seriesColor, ticksFor, UiChartCurve, UiChartSeries } from './scale';

export type { UiChartCurve } from './scale';
export type UiCartesianType = 'bar' | 'line' | 'area';

export interface UiCartesianSeries extends UiChartSeries {
  /** Solo en `ui-composed-chart`: cómo se dibuja la serie. Por defecto, barras. */
  type?: UiCartesianType;
  /** Línea punteada, útil para metas o el período anterior. */
  dashed?: boolean;
  /** Eje de la serie: `right` usa una segunda escala a la derecha (por ejemplo, porcentajes). */
  axis?: 'left' | 'right';
}

export interface UiChartTooltipData {
  title: string;
  index: number;
  items: UiChartTooltipItem[];
}

export interface UiChartTooltipContext {
  $implicit: UiChartTooltipData;
}

const MAX_AXIS_LABELS = 12;

/** La etiqueta con más caracteres, para medir la columna del eje. */
const widest = (labels: readonly string[]) => labels.reduce((longest, label) => (label.length > longest.length ? label : longest), '');

let nextId = 0;

/**
 * Base de los gráficos con ejes (barras, líneas, áreas y combinados).
 * Cada gráfico define cómo se dibuja cada serie.
 */
@Directive()
export abstract class UiCartesianChart {
  protected readonly t = inject(UI_MESSAGES);

  readonly label = input.required<string>();
  readonly categories = input.required<readonly string[]>();
  readonly series = input.required<readonly UiCartesianSeries[]>();
  readonly height = input(240);
  readonly format = input<(value: number) => string>();
  /** Apila las series del mismo tipo (barras con barras, áreas con áreas). */
  readonly stacked = input(false);
  readonly curve = input<UiChartCurve>('smooth');
  readonly dots = input(false);
  readonly grid = input(true);
  readonly xAxis = input(true);
  readonly yAxis = input(true);
  /** Por defecto se muestra cuando hay más de una serie. */
  readonly legend = input<boolean>();
  /** Versión mínima sin ejes, grilla ni leyenda, para tarjetas de KPI. */
  readonly sparkline = input(false);
  readonly tooltip = input(true);
  readonly indicator = input<UiChartTooltipIndicator>('dot');
  readonly tooltipTemplate = input<TemplateRef<UiChartTooltipContext>>();
  /** Título del tooltip a partir de la categoría (por ejemplo, para mostrar el mes completo). */
  readonly tooltipLabel = input<(category: string) => string>();
  /** Formato de los valores del tooltip. Por defecto, el de `format`. */
  readonly tooltipFormat = input<(value: number) => string>();
  /** Formato del eje derecho y de sus series. Por defecto, el de `format`. */
  readonly formatRight = input<(value: number) => string>();

  /** Tipo con que se dibuja cada serie. */
  protected abstract typeOf(series: UiCartesianSeries): UiCartesianType;
  /** Barras horizontales: solo lo activa `ui-bar-chart`. */
  protected readonly horizontal = computed(() => false);

  protected readonly id = `ui-chart-${nextId++}`;
  protected readonly active = signal<number | null>(null);
  protected readonly formatValue = computed(() => this.format() ?? numberFormat(this.t.locale));
  protected readonly formatAxis = (value: number) => formatAxis(value, this.t.locale);

  /** Como en HeroUI, las barras horizontales no llevan grilla. */
  protected readonly showGrid = computed(() => this.grid() && !this.sparkline() && !this.horizontal());
  protected readonly showXAxis = computed(() => this.xAxis() && !this.sparkline());
  protected readonly showYAxis = computed(() => this.yAxis() && !this.sparkline());
  protected readonly showLegend = computed(() => !this.sparkline() && (this.legend() ?? this.visible().length > 1));

  protected readonly visible = computed(() =>
    foldSeries(this.series(), this.t.others).map((item, index) => ({
      ...item,
      type: this.typeOf(item),
      axis: item.axis ?? 'left',
      color: seriesColor(item, index),
      gradient: `${this.id}-fill-${index}`,
    })),
  );

  /** Inicio y fin de cada valor, ya apilados cuando corresponde. */
  private readonly stacks = computed(() => {
    const count = this.categories().length;
    const bases = new Map<string, number[]>();

    return this.visible().map((item) => {
      const key = `${item.type}|${item.axis}`;
      const stack = this.stacked() && item.type !== 'line';
      if (stack && !bases.has(key)) bases.set(key, Array(count).fill(0));
      const base = stack ? bases.get(key)! : null;

      return Array.from({ length: count }, (_, index) => {
        const value = item.values[index] ?? 0;
        const start = base ? base[index] : 0;
        const end = base ? start + Math.max(0, value) : Math.max(0, value);
        if (base) base[index] = end;
        return { value, start, end };
      });
    });
  });

  private ticksOf(axis: 'left' | 'right'): number[] {
    const ends = this.stacks().flatMap((points, series) => (this.visible()[series].axis === axis ? points.map((point) => point.end) : []));
    return ticksFor(Math.max(0, ...ends));
  }

  protected readonly ticks = computed(() => this.ticksOf('left'));
  protected readonly top = computed(() => this.ticks()[this.ticks().length - 1]);
  protected readonly hasRightAxis = computed(() => this.visible().some((item) => item.axis === 'right'));
  protected readonly rightTicks = computed(() => this.ticksOf('right'));
  /** Las marcas del eje derecho, a la altura de las del izquierdo. */
  protected readonly rightLabels = computed(() => {
    const left = this.ticks();
    const right = this.rightTicks();
    const top = right[right.length - 1];
    return left.map((tick, index) => ({ at: (tick / this.top()) * 100, value: (top / (left.length - 1)) * index }));
  });
  protected readonly widestTick = computed(() => widest(this.ticks().map(this.formatAxis)));
  protected readonly widestRightTick = computed(() => widest(this.rightLabels().map((tick) => this.formatRightAxis(tick.value))));
  protected readonly formatRightAxis = (value: number) => (this.formatRight() ?? ((amount: number) => formatAxis(amount, this.t.locale)))(value);

  protected readonly labelEvery = computed(() => Math.ceil(this.categories().length / MAX_AXIS_LABELS));
  protected readonly hasBars = computed(() => this.visible().some((item) => item.type === 'bar'));
  protected readonly hasAreas = computed(() => this.visible().some((item) => item.type === 'area'));
  /** Sin barras, las líneas y áreas van de borde a borde, como en HeroUI. */
  private readonly edgeToEdge = computed(() => !this.hasBars() && !this.horizontal());

  private draws = 0;
  /** Cambia con los datos: las líneas y áreas se vuelven a dibujar con su animación. */
  protected readonly drawKey = computed(() => {
    this.series();
    this.categories();
    return ++this.draws;
  });

  protected position(index: number): number {
    const count = this.categories().length;
    if (!this.edgeToEdge()) return ((index + 0.5) / count) * 100;
    return count > 1 ? (index / (count - 1)) * 100 : 50;
  }

  protected readonly columns = computed(() => {
    const visible = this.visible();
    const stacks = this.stacks();
    const tops = { left: this.top(), right: this.rightTicks()[this.rightTicks().length - 1] };

    return this.categories().map((category, index) => {
      const points = visible.map((item, series) => ({
        name: item.name,
        color: item.color,
        type: item.type,
        axis: item.axis,
        value: stacks[series][index].value,
        start: (stacks[series][index].start / tops[item.axis]) * 100,
        end: (stacks[series][index].end / tops[item.axis]) * 100,
      }));
      const bars = points.filter((point) => point.type === 'bar');
      const slots = this.stacked() ? (bars.length ? [bars] : []) : bars.map((bar) => [bar]);

      return { category, position: this.position(index), points, slots };
    });
  });

  /** Forma de las barras: una píldora si es la única serie, delgadas si van agrupadas, anchas si se apilan. */
  protected readonly barShape = computed(() => {
    const bars = this.visible().filter((item) => item.type === 'bar').length;
    const pill = this.visible().length === 1;
    const stacked = this.stacked() && bars > 1;
    const size = stacked ? 'large' : bars === 1 ? 'medium' : 'small';
    if (this.horizontal()) {
      return { slot: { large: 'h-6', medium: 'h-4', small: 'h-2.5' }[size], outer: pill ? 'rounded-e-full' : 'rounded-e-[4px]' };
    }
    return { slot: { large: 'w-8', medium: 'w-4', small: 'w-2.5' }[size], outer: pill ? 'rounded-full' : 'rounded-t-[4px]' };
  });

  protected readonly paths = computed(() => {
    const columns = this.columns();

    return this.visible().flatMap((item, series) => {
      if (item.type === 'bar') return [];
      const tops = columns.map((column) => ({ x: column.position, y: 100 - column.points[series].end }));
      const bases = columns.map((column) => ({ x: column.position, y: 100 - column.points[series].start })).reverse();
      const line = curvePath(tops, this.curve());
      const back = curvePath(bases, this.curve()).replace(/^M/, 'L');
      const area = item.type === 'area' && tops.length ? `${line}${back}Z` : '';

      return [{ name: item.name, color: item.color, dashed: !!item.dashed, line, area, gradient: item.gradient, series }];
    });
  });

  protected readonly tooltipData = computed<UiChartTooltipData | null>(() => {
    const index = this.active();
    const column = index === null ? null : this.columns()[index];
    if (!column || index === null) return null;

    const format = this.tooltipFormat() ?? this.formatValue();
    const right = this.formatRight() ?? format;
    return {
      title: this.tooltipLabel()?.(column.category) ?? column.category,
      index,
      items: column.points.map((point) => ({
        label: point.name,
        value: (point.axis === 'right' ? right : format)(point.value),
        color: point.color,
      })),
    };
  });

  /** El tooltip se abre hacia el lado con más espacio. */
  protected readonly tooltipFlip = computed(() => {
    const index = this.active();
    return index !== null && this.position(index) > 60;
  });

  protected onPointer(event: PointerEvent, plot: HTMLElement): void {
    const rect = plot.getBoundingClientRect();
    const ratio = this.horizontal() ? (event.clientY - rect.top) / rect.height : (event.clientX - rect.left) / rect.width;
    const count = this.categories().length;
    const index = this.edgeToEdge() ? Math.round(ratio * (count - 1)) : Math.floor(ratio * count);
    this.active.set(Math.min(this.categories().length - 1, Math.max(0, index)));
  }

  protected onKeydown(event: KeyboardEvent): void {
    const last = this.categories().length - 1;
    const current = this.active() ?? -1;
    const next = this.horizontal() ? 'ArrowDown' : 'ArrowRight';
    const previous = this.horizontal() ? 'ArrowUp' : 'ArrowLeft';
    const targets: Record<string, number | null> = {
      [next]: Math.min(last, current + 1),
      [previous]: Math.max(0, current - 1),
      Home: 0,
      End: last,
      Escape: null,
    };
    if (!(event.key in targets)) return;

    event.preventDefault();
    this.active.set(targets[event.key]);
  }

  /** Redondea solo el extremo libre de la barra (el de arriba de la pila). */
  protected barRadius(slot: readonly unknown[], index: number): string {
    return index === slot.length - 1 ? this.barShape().outer : '';
  }
}
