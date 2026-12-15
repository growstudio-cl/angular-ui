import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input, signal, TemplateRef } from '@angular/core';

import { UiChartLegend } from '../chart-legend/chart-legend';
import { UiChartTooltip, UiChartTooltipIndicator } from '../chart-tooltip/chart-tooltip';
import { UiChartTooltipContext, UiChartTooltipData } from '../chart/cartesian';
import { foldSeries, formatAxis, numberFormat, polar, seriesColor, ticksFor, UiChartSeries } from '../chart/scale';
import { UI_MESSAGES } from '../i18n/messages';

export type { UiChartSeries as UiRadarSeries } from '../chart/scale';
export type { UiChartTooltipContext } from '../chart/cartesian';

const RADIUS = 36;

/** Compara varias series en ejes que salen del centro, uno por categoría. */
@Component({
  selector: 'ui-radar-chart',
  imports: [NgTemplateOutlet, UiChartLegend, UiChartTooltip],
  host: { class: 'block' },
  template: `
    <figure class="m-0">
      <figcaption class="sr-only">{{ label() }}</figcaption>

      @if (legend() ?? shapes().length > 1) {
        <ui-chart-legend data-legend class="mb-4" [items]="shapes()" />
      }

      <div
        #box
        tabindex="0"
        role="group"
        class="w-full aspect-square mx-auto relative"
        [style.max-width.px]="size()"
        [attr.aria-label]="t.chartHint(label())"
        (pointermove)="onPointer($event, box)"
        (pointerleave)="active.set(null)"
        (keydown)="onKeydown($event, box)"
        (blur)="active.set(null)"
      >
        <svg class="size-full overflow-visible" viewBox="0 0 100 100" aria-hidden="true">
          <g fill="none" style="stroke: var(--color-line)">
            @for (ring of rings(); track ring.tick) {
              @if (grid() === 'circle') {
                <circle data-grid cx="50" cy="50" [attr.r]="ring.radius" vector-effect="non-scaling-stroke" />
              } @else {
                <polygon data-grid [attr.points]="ring.points" vector-effect="non-scaling-stroke" />
              }
            }
            @for (axis of axes(); track $index; let index = $index) {
              <line x1="50" y1="50" [attr.x2]="axis.end[0]" [attr.y2]="axis.end[1]" vector-effect="non-scaling-stroke" [style.stroke]="index === active() ? 'var(--color-line-hover)' : null" />
            }
          </g>

          @for (shape of shapes(); track shape.name) {
            <polygon
              data-shape
              class="origin-center [transform-box:view-box] animate-chart-pop motion-reduce:animate-none"
              stroke-width="2"
              stroke-linejoin="round"
              vector-effect="non-scaling-stroke"
              [attr.points]="shape.points"
              [style.stroke]="shape.color"
              [style.fill]="shape.color"
              [attr.fill-opacity]="fill() ? (shapes().length > 1 ? 0.12 : 0.18) : 0"
            />
          }
          @for (shape of shapes(); track shape.name) {
            @for (point of shape.vertices; track $index; let index = $index) {
              @if (dots() || index === active()) {
                <circle data-dot [attr.cx]="point[0]" [attr.cy]="point[1]" [attr.r]="index === active() ? 2 : 1.3" [style.fill]="shape.color" style="stroke: var(--color-surface)" stroke-width="0.6" />
              }
            }
          }
        </svg>

        @for (axis of axes(); track $index; let index = $index) {
          <span
            class="text-[11px] text-subtle whitespace-nowrap pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
            [class.text-ink]="index === active()"
            [style.left.%]="axis.label[0]"
            [style.top.%]="axis.label[1]"
            >{{ axis.category }}</span
          >
        }

        @if (radiusAxis()) {
          @for (ring of rings(); track ring.tick) {
            <span class="text-[10px] text-faint tabular-nums leading-none pointer-events-none pl-1 absolute -translate-y-1/2" aria-hidden="true" [style.left.%]="50" [style.top.%]="50 - ring.radius">{{ formatAxis(ring.tick) }}</span>
          }
        }

        @if (tooltip() ? tooltipData() : null; as data) {
          <div
            class="whitespace-nowrap pointer-events-none absolute z-10"
            role="status"
            [style.left.px]="pointer().x"
            [style.top.px]="pointer().y"
            [style.transform]="pointer().flip ? 'translate(calc(-100% - 12px), 12px)' : 'translate(12px, 12px)'"
          >
            @if (tooltipTemplate(); as template) {
              <ng-container [ngTemplateOutlet]="template" [ngTemplateOutletContext]="{ $implicit: data }" />
            } @else {
              <ui-chart-tooltip [title]="data.title" [items]="data.items" [indicator]="indicator()" />
            }
          </div>
        }
      </div>

      <div class="sr-only">
        <table>
          <caption>{{ label() }}</caption>
          <thead>
            <tr>
              <th scope="col">{{ t.category }}</th>
              @for (shape of shapes(); track shape.name) {
                <th scope="col">{{ shape.name }}</th>
              }
            </tr>
          </thead>
          <tbody>
            @for (category of categories(); track $index; let index = $index) {
              <tr>
                <th scope="row">{{ category }}</th>
                @for (shape of shapes(); track shape.name) {
                  <td>{{ formatValue()(shape.values[index] ?? 0) }}</td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>
    </figure>
  `,
})
export class UiRadarChart {
  protected readonly t = inject(UI_MESSAGES);

  readonly label = input.required<string>();
  readonly categories = input.required<readonly string[]>();
  readonly series = input.required<readonly UiChartSeries[]>();
  readonly format = input<(value: number) => string>();
  /** Cuántos anillos de referencia, como máximo. */
  readonly levels = input(4);
  readonly grid = input<'polygon' | 'circle'>('polygon');
  readonly fill = input(true);
  readonly dots = input(false);
  /** Muestra los valores de los anillos sobre el eje superior. */
  readonly radiusAxis = input(false);
  readonly legend = input<boolean>();
  readonly size = input(320);
  readonly tooltip = input(true);
  readonly indicator = input<UiChartTooltipIndicator>('dot');
  readonly tooltipTemplate = input<TemplateRef<UiChartTooltipContext>>();
  /** Título del tooltip a partir de la categoría (por ejemplo, para mostrar el mes completo). */
  readonly tooltipLabel = input<(category: string) => string>();
  /** Formato de los valores del tooltip. Por defecto, el de `format`. */
  readonly tooltipFormat = input<(value: number) => string>();

  protected readonly active = signal<number | null>(null);
  protected readonly pointer = signal({ x: 0, y: 0, flip: false });
  protected readonly formatValue = computed(() => this.format() ?? numberFormat(this.t.locale));
  protected readonly formatAxis = (value: number) => formatAxis(value, this.t.locale);

  private readonly visible = computed(() =>
    foldSeries(this.series(), this.t.others).map((item, index) => ({ ...item, color: seriesColor(item, index) })),
  );
  private readonly ticks = computed(() =>
    ticksFor(Math.max(0, ...this.visible().flatMap((item) => item.values)), Math.max(1, this.levels())),
  );
  private readonly top = computed(() => this.ticks()[this.ticks().length - 1]);
  private readonly angle = (index: number) => (360 * index) / Math.max(1, this.categories().length);

  protected readonly axes = computed(() =>
    this.categories().map((category, index) => ({
      category,
      end: polar(50, 50, RADIUS, this.angle(index)),
      label: polar(50, 50, RADIUS + 9, this.angle(index)),
    })),
  );

  protected readonly rings = computed(() =>
    this.ticks()
      .filter((tick) => tick > 0)
      .map((tick) => {
        const radius = (tick / this.top()) * RADIUS;
        const points = this.categories().map((_, index) => polar(50, 50, radius, this.angle(index)).join(',')).join(' ');
        return { tick, radius, points };
      }),
  );

  protected readonly shapes = computed(() =>
    this.visible().map((item) => {
      const vertices = this.categories().map((_, index) =>
        polar(50, 50, (Math.max(0, item.values[index] ?? 0) / this.top()) * RADIUS, this.angle(index)),
      );
      return { name: item.name, color: item.color, values: item.values, vertices, points: vertices.map((point) => point.join(',')).join(' ') };
    }),
  );

  protected readonly tooltipData = computed<UiChartTooltipData | null>(() => {
    const index = this.active();
    if (index === null || !this.categories()[index]) return null;

    const format = this.tooltipFormat() ?? this.formatValue();
    const category = this.categories()[index];
    return {
      title: this.tooltipLabel()?.(category) ?? category,
      index,
      items: this.shapes().map((shape) => ({ label: shape.name, value: format(shape.values[index] ?? 0), color: shape.color })),
    };
  });

  protected onPointer(event: PointerEvent, box: HTMLElement): void {
    const rect = box.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const degrees = (Math.atan2(x - rect.width / 2, rect.height / 2 - y) * 180) / Math.PI;
    const count = this.categories().length;

    this.pointer.set({ x, y, flip: x > rect.width / 2 });
    this.active.set(count ? Math.round(((degrees + 360) % 360) / (360 / count)) % count : null);
  }

  protected onKeydown(event: KeyboardEvent, box: HTMLElement): void {
    const count = this.categories().length;
    const current = this.active() ?? -1;
    const targets: Record<string, number | null> = {
      ArrowRight: (current + 1) % count,
      ArrowDown: (current + 1) % count,
      ArrowLeft: (current - 1 + count) % count,
      ArrowUp: (current - 1 + count) % count,
      Home: 0,
      End: count - 1,
      Escape: null,
    };
    if (!count || !(event.key in targets)) return;

    event.preventDefault();
    const index = targets[event.key];
    if (index !== null) {
      const size = box.getBoundingClientRect().width;
      const [x, y] = this.axes()[index].end.map((value) => (value / 100) * size);
      this.pointer.set({ x, y, flip: x > size / 2 });
    }
    this.active.set(index);
  }
}
