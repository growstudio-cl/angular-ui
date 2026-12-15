import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input, signal, TemplateRef } from '@angular/core';

import { UiChartLegend } from '../chart-legend/chart-legend';
import { UiChartTooltip, UiChartTooltipIndicator } from '../chart-tooltip/chart-tooltip';
import { UiChartTooltipContext, UiChartTooltipData } from '../chart/cartesian';
import { arcLine, arcPath, foldSeries, numberFormat, seriesColor } from '../chart/scale';
import { UI_MESSAGES } from '../i18n/messages';

export type { UiChartTooltipContext } from '../chart/cartesian';

export interface UiPieItem {
  label: string;
  value: number;
  color?: string;
}

/** `legend`: nombres debajo; `values`: nombres y valores debajo; `breakdown`: lista al costado con valor y porcentaje. */
export type UiPieLegend = 'none' | 'legend' | 'values' | 'breakdown';

const OUTER = 46;

/**
 * Torta o dona (con `innerRadius` mayor que 0), con el diseño de HeroUI: la dona es un anillo
 * delgado de puntas redondeadas que parte a la derecha y avanza en sentido antihorario.
 * El centro muestra el total o lo que pongas con el atributo `chart-center`. Con `innerItems`
 * se dibuja un segundo anillo por dentro (dona anidada).
 */
@Component({
  selector: 'ui-pie-chart',
  imports: [NgTemplateOutlet, UiChartLegend, UiChartTooltip],
  host: { class: 'block' },
  template: `
    <figure class="m-0">
      <figcaption class="sr-only">{{ label() }}</figcaption>

      <div class="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
      <div
        #box
        tabindex="0"
        role="group"
        class="shrink-0 relative"
        [attr.aria-label]="t.chartHint(label())"
        [style.width.px]="size()"
        [style.height.px]="size()"
        (pointerleave)="active.set(null)"
        (keydown)="onKeydown($event, box)"
        (blur)="active.set(null)"
      >
        <svg class="size-full overflow-visible animate-chart-pop motion-reduce:animate-none" viewBox="0 0 100 100" aria-hidden="true">
          @if (!total()) {
            <path [attr.d]="empty()" style="fill: var(--color-fill)" />
          }
          @for (segment of segments(); track $index; let index = $index) {
            <path
              data-slice
              class="origin-center [transform-box:view-box] transition-[opacity,scale] duration-200"
              [class.scale-105]="active() === index"
              [attr.d]="segment.path"
              [attr.fill]="segment.width ? 'none' : segment.color"
              [attr.stroke]="segment.width ? segment.color : null"
              [attr.stroke-width]="segment.width || null"
              [attr.stroke-linecap]="segment.width ? 'round' : null"
              [attr.opacity]="active() === null || active() === index ? 1 : 0.35"
              (pointermove)="onPointer($event, box, index)"
            />
          }
        </svg>

        @if (innerRadius() > 0) {
          <div class="flex flex-col items-center justify-center text-center pointer-events-none absolute inset-0">
            <ng-content select="[chart-center]">
              @if (showTotal()) {
                <span class="font-semibold text-xl text-ink tracking-tight tabular-nums">{{ formatValue()(total()) }}</span>
                <span class="text-[11px] text-subtle">{{ totalLabel() ?? t.total }}</span>
              }
            </ng-content>
          </div>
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
              <ui-chart-tooltip [items]="data.items" [indicator]="indicator()" [hideHeader]="true" />
            }
          </div>
        }
      </div>

      @if (legend() === 'breakdown') {
        <ul class="flex flex-col min-w-56 text-[13px] gap-1">
          @for (segment of segments(); track $index; let index = $index) {
            <li
              tabindex="0"
              class="flex items-center px-2 py-1.5 rounded-lg gap-3 hover:bg-surface-subtle"
              [class.bg-surface-subtle]="active() === index"
              (pointerenter)="focusSlice(index, box)"
              (pointerleave)="active.set(null)"
              (focus)="focusSlice(index, box)"
              (blur)="active.set(null)"
            >
              <span class="shrink-0 size-2.5 rounded-full" aria-hidden="true" [style.background]="segment.color"></span>
              <span class="flex-1 min-w-0 text-ink truncate">{{ segment.label }}</span>
              <span class="font-semibold text-ink tabular-nums">{{ formatValue()(segment.value) }}</span>
              <span data-share class="w-14 text-xs text-subtle text-right tabular-nums">({{ segment.share }}%)</span>
            </li>
          }
        </ul>
      }
      </div>

      @if (legend() === 'legend' || legend() === 'values') {
        <ui-chart-legend data-legend class="mt-5" align="center" [items]="legendItems()" />
      }

      <div class="sr-only">
        <table>
          <caption>{{ label() }}</caption>
          <tbody>
            @for (segment of segments(); track $index) {
              <tr>
                <th scope="row">{{ segment.label }}</th>
                <td>{{ formatValue()(segment.value) }}</td>
                <td>{{ segment.percent }}%</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </figure>
  `,
})
export class UiPieChart {
  protected readonly t = inject(UI_MESSAGES);

  readonly label = input.required<string>();
  readonly items = input.required<readonly UiPieItem[]>();
  /** Segundo anillo, por dentro del primero. */
  readonly innerItems = input<readonly UiPieItem[]>();
  /** Fracción del radio que queda hueca: 0 es una torta, 0.86 la dona delgada de HeroUI. */
  readonly innerRadius = input(0.86);
  /** Separación entre porciones, en grados. */
  readonly padAngle = input(0);
  readonly size = input(180);
  readonly format = input<(value: number) => string>();
  readonly totalLabel = input<string>();
  readonly showTotal = input(true);
  readonly legend = input<UiPieLegend>('legend');
  readonly tooltip = input(true);
  readonly indicator = input<UiChartTooltipIndicator>('dot');
  readonly tooltipTemplate = input<TemplateRef<UiChartTooltipContext>>();

  protected readonly active = signal<number | null>(null);
  protected readonly pointer = signal({ x: 0, y: 0, flip: false });
  protected readonly formatValue = computed(() => this.format() ?? numberFormat(this.t.locale));

  private readonly fold = (items: readonly UiPieItem[]) =>
    foldSeries(
      items.map((item) => ({ name: item.label, values: [Math.max(0, item.value)], color: item.color })),
      this.t.others,
    );
  private readonly sum = (items: readonly { values: readonly number[] }[]) => items.reduce((sum, item) => sum + item.values[0], 0);

  private readonly hole = computed(() => Math.min(0.9, Math.max(0, this.innerRadius())));
  protected readonly total = computed(() => this.sum(this.fold(this.items())));
  protected readonly empty = computed(() => arcPath(50, 50, OUTER, OUTER * this.hole(), 0, 360));

  /**
   * Porciones de todos los anillos: primero el exterior, luego el interior. Los ángulos parten
   * a la derecha (las 3 en punto) y avanzan en sentido antihorario.
   */
  protected readonly segments = computed(() => {
    const nested = this.innerItems();
    const hole = this.hole();
    const rings = nested?.length
      ? [
          { items: this.fold(this.items()), outer: OUTER, inner: OUTER * Math.max(hole, 0.8) },
          { items: this.fold(nested), outer: OUTER * 0.7, inner: OUTER * Math.max(hole, 0.8) * 0.7 },
        ]
      : [{ items: this.fold(this.items()), outer: OUTER, inner: OUTER * hole }];

    return rings.flatMap((ring) => {
      const total = this.sum(ring.items);
      const pad = ring.items.filter((item) => item.values[0] > 0).length > 1 ? this.padAngle() : 0;
      const width = ring.inner > 0 ? ring.outer - ring.inner : 0;
      let angle = 0;

      return ring.items.map((item, index) => {
        const value = item.values[0];
        const sweep = total ? (value / total) * 360 : 0;
        // En nuestras coordenadas el 0 está arriba y crece en sentido horario.
        const start = 90 - (angle + sweep) + pad / 2;
        const end = Math.max(start, 90 - angle - pad / 2);
        const middle = 90 - (angle + sweep / 2);
        angle += sweep;

        return {
          label: item.name,
          value,
          color: seriesColor(item, index),
          percent: total ? Math.round((value / total) * 100) : 0,
          share: total ? ((value / total) * 100).toFixed(1) : '0.0',
          width,
          path: sweep <= 0 ? '' : width ? arcLine(50, 50, ring.inner + width / 2, start, end) : arcPath(50, 50, ring.outer, 0, start, end),
          middle,
          radius: (ring.outer + ring.inner) / 2,
        };
      });
    });
  });

  protected readonly legendItems = computed(() =>
    this.segments().map((segment) => ({
      label: this.legend() === 'values' ? `${segment.label} (${this.formatValue()(segment.value)})` : segment.label,
      color: segment.color,
    })),
  );

  protected readonly tooltipData = computed<UiChartTooltipData | null>(() => {
    const index = this.active();
    const segment = index === null ? null : this.segments()[index];
    if (!segment || index === null) return null;

    return {
      title: segment.label,
      index,
      items: [{ label: segment.label, value: `${this.formatValue()(segment.value)} · ${segment.percent}%`, color: segment.color }],
    };
  });

  protected onPointer(event: PointerEvent, box: HTMLElement, index: number): void {
    const rect = box.getBoundingClientRect();
    const x = event.clientX - rect.left;
    this.pointer.set({ x, y: event.clientY - rect.top, flip: x > rect.width / 2 });
    this.active.set(index);
  }

  protected onKeydown(event: KeyboardEvent, box: HTMLElement): void {
    const count = this.segments().length;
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
    if (index === null) this.active.set(null);
    else this.focusSlice(index, box);
  }

  /** Desde el teclado o el desglose, el tooltip sale junto a la porción. */
  protected focusSlice(index: number, box: HTMLElement): void {
    const segment = this.segments()[index];
    const size = box.getBoundingClientRect().width || this.size();
    const radians = ((segment.middle - 90) * Math.PI) / 180;
    const distance = (segment.radius / 100) * size;
    const x = size / 2 + Math.cos(radians) * distance;

    this.pointer.set({ x, y: size / 2 + Math.sin(radians) * distance, flip: x > size / 2 });
    this.active.set(index);
  }
}
