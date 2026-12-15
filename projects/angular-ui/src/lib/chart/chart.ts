import { Component, computed, inject, input, signal } from '@angular/core';

import { UI_MESSAGES } from '../i18n/messages';
import { foldSeries, formatAxis, linePath, numberFormat, SERIES_COLORS, ticksFor, UiChartSeries } from './scale';

export type { UiChartSeries } from './scale';
export type UiChartType = 'bar' | 'line' | 'area';

const MAX_AXIS_LABELS = 12;

interface Bar {
  name: string;
  color: string;
  tint: string;
  height: number;
  classes: string;
}

const SOFT_BAR = 'w-full shrink-0 rounded-xl animate-chart-grow motion-reduce:animate-none origin-bottom relative';
const GROUP_BAR = 'w-full shrink-0 rounded-t-lg rounded-b-sm animate-chart-grow motion-reduce:animate-none origin-bottom relative';
const SEGMENT = 'w-full shrink-0 rounded-lg animate-chart-grow motion-reduce:animate-none origin-bottom relative';

let nextId = 0;

@Component({
  selector: 'ui-chart',
  templateUrl: './chart.html',
  host: { class: 'block' },
})
export class UiChart {
  protected readonly t = inject(UI_MESSAGES);
  readonly label = input.required<string>();
  readonly categories = input.required<readonly string[]>();
  readonly series = input.required<readonly UiChartSeries[]>();
  readonly type = input<UiChartType>('bar');
  readonly height = input(220);
  readonly format = input<(value: number) => string>();

  protected readonly formatValue = computed(() => this.format() ?? numberFormat(this.t.locale));
  readonly stacked = input(false);
  readonly curve = input<'smooth' | 'linear'>('smooth');
  readonly dots = input(false);
  readonly yAxis = input(false);
  /** Por defecto se muestra con más de una serie. En una tarjeta, usa `ui-chart-legend` en `card-action`. */
  readonly legend = input<boolean>();

  protected readonly id = `ui-chart-${nextId++}`;

  protected readonly active = signal<number | null>(null);
  protected readonly formatAxis = (value: number) => formatAxis(value, this.t.locale);
  /** La etiqueta con más caracteres, para que la columna del eje mida lo justo. */
  protected readonly widestTick = computed(() =>
    this.ticks().map(this.formatAxis).reduce((longest, label) => (label.length > longest.length ? label : longest), ''),
  );

  protected readonly visible = computed(() =>
    foldSeries(this.series(), this.t.others).map((item, index) => ({ ...item, color: SERIES_COLORS[index] })),
  );
  private readonly isStacked = computed(() => this.stacked() && this.type() === 'bar');
  private readonly peak = computed(() => {
    const series = this.visible();
    const values = this.isStacked()
      ? this.categories().map((_, index) => series.reduce((sum, item) => sum + Math.max(0, item.values[index] ?? 0), 0))
      : series.flatMap((item) => item.values);
    return Math.max(0, ...values);
  });
  protected readonly ticks = computed(() => ticksFor(this.peak()));
  protected readonly gridlines = computed(() => this.type() !== 'bar' || this.yAxis());
  protected readonly top = computed(() =>
    this.gridlines() ? this.ticks()[this.ticks().length - 1] : this.peak() || 1,
  );
  protected readonly labelEvery = computed(() => Math.ceil(this.categories().length / MAX_AXIS_LABELS));

  protected readonly columns = computed(() =>
    this.categories().map((category, index) => {
      const points = this.visible().map((item) => {
        const value = item.values[index] ?? 0;
        return {
          name: item.name,
          color: item.color,
          halo: `0 0 0 3px var(--color-surface), 0 0 0 7px color-mix(in srgb, ${item.color} 22%, transparent)`,
          value,
          height: (Math.max(0, value) / this.top()) * 100,
        };
      });

      return {
        category,
        x: ((index + 0.5) / this.categories().length) * 100,
        points,
        slots: this.slotsFor(points),
      };
    }),
  );

  protected readonly lastColumn = computed(() => this.columns()[this.columns().length - 1]);
  protected readonly highlighted = computed(() => this.active() ?? this.categories().length - 1);
  protected readonly hasBadge = computed(() => this.type() === 'bar' && (this.visible().length === 1 || this.isStacked()));
  protected readonly badge = computed(() => {
    const column = this.lastColumn();
    if (!column || !this.hasBadge() || this.active() !== null) return null;

    const value = column.points.reduce((sum, point) => sum + Math.max(0, point.value), 0);
    return { x: column.x, value, height: (value / this.top()) * 100, shift: this.categories().length > 8 ? column.x : 50 };
  });

  protected readonly paths = computed(() => {
    const columns = this.columns();
    const smooth = this.curve() === 'smooth';

    return this.visible().map((item, series) => {
      const points = columns.map((column) => ({ x: column.x, y: 100 - column.points[series].height }));
      const line = linePath(points, smooth);
      const area = points.length ? `${line}L${points[points.length - 1].x} 100L${points[0].x} 100Z` : '';
      return { color: item.color, line, area, gradient: `${this.id}-fill-${series}` };
    });
  });

  protected readonly tooltip = computed(() => {
    const index = this.active();
    return index === null ? null : (this.columns()[index] ?? null);
  });

  protected readonly tooltipBelow = computed(() => this.tooltip()?.points.some((point) => point.height > 55) ?? false);

  protected onPointer(event: PointerEvent, plot: HTMLElement): void {
    const rect = plot.getBoundingClientRect();
    const index = Math.floor(((event.clientX - rect.left) / rect.width) * this.categories().length);
    this.active.set(Math.min(this.categories().length - 1, Math.max(0, index)));
  }

  protected onKeydown(event: KeyboardEvent): void {
    const last = this.categories().length - 1;
    const current = this.active() ?? -1;
    const targets: Record<string, number | null> = {
      ArrowRight: Math.min(last, current + 1),
      ArrowLeft: Math.max(0, current - 1),
      Home: 0,
      End: last,
      Escape: null,
    };
    if (!(event.key in targets)) return;

    event.preventDefault();
    this.active.set(targets[event.key]);
  }

  private slotsFor(points: readonly { name: string; color: string; height: number }[]): { classes: string; bars: Bar[] }[] {
    const bar = (point: (typeof points)[number], classes: string): Bar => ({
      name: point.name,
      color: point.color,
      tint: `color-mix(in srgb, ${point.color} 16%, var(--color-surface))`,
      height: point.height,
      classes,
    });

    if (this.isStacked()) {
      return [{ classes: 'flex flex-col-reverse gap-1', bars: points.map((point) => bar(point, SEGMENT)) }];
    }
    const shape = points.length === 1 ? SOFT_BAR : GROUP_BAR;
    return points.map((point) => ({ classes: 'flex items-end', bars: [bar(point, shape)] }));
  }
}
