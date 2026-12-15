import { Component, computed, inject, input, signal } from '@angular/core';

import { arcLine, numberFormat, seriesColor, SERIES_COLORS } from '../chart/scale';
import { UI_MESSAGES } from '../i18n/messages';

export interface UiRadialItem {
  label: string;
  value: number;
  /** Valor que completa el anillo. Si falta, se usa el `max` del gráfico. */
  max?: number;
  color?: string;
}

export type UiRadialVariant = 'ring' | 'gauge';

const OUTER = 49;
/** El gauge cubre 240°: de las 8 a las 4, pasando por arriba. */
const GAUGE = { start: -120, span: 240, height: 78 };

/**
 * Anillos concéntricos de progreso (`ring`) o un medidor de 240° (`gauge`), con el diseño de
 * HeroUI: el primer elemento va en el anillo de adentro. El centro muestra el anillo activo,
 * o lo que pongas con el atributo `chart-center`.
 */
@Component({
  selector: 'ui-radial-chart',
  host: { class: 'block' },
  template: `
    <figure class="m-0">
      <figcaption class="sr-only">{{ label() }}</figcaption>

      <div
        tabindex="0"
        role="group"
        class="shrink-0 mx-auto relative"
        [attr.aria-label]="t.chartHint(label())"
        [style.width.px]="size()"
        [style.height.px]="gauge() ? (size() * GAUGE.height) / 100 : size()"
        (keydown)="onKeydown($event)"
        (blur)="active.set(null)"
      >
        <svg class="size-full overflow-visible" [attr.viewBox]="gauge() ? '0 0 100 ' + GAUGE.height : '0 0 100 100'" aria-hidden="true">
          @for (ring of rings(); track ring.label; let index = $index) {
            <g data-ring class="transition-opacity" [attr.opacity]="active() === null || active() === index ? 1 : 0.4" (pointerenter)="active.set(index)" (pointerleave)="active.set(null)">
              <path [attr.d]="ring.track" fill="none" stroke-linecap="round" style="stroke: var(--color-fill)" [attr.stroke-width]="thickness()" />
              @if (ring.progress) {
                <path data-progress class="[stroke-dasharray:1] animate-chart-draw motion-reduce:animate-none" pathLength="1" [attr.d]="ring.progress" fill="none" stroke-linecap="round" [style.stroke]="ring.color" [attr.stroke-width]="thickness()" [style.animation-delay.ms]="index * 120" />
              }
            </g>
          }
        </svg>

        <div
          class="flex flex-col items-center justify-center text-center pointer-events-none absolute inset-x-0"
          [class]="gauge() ? '-translate-y-1/2' : 'inset-y-0'"
          [style.top.%]="gauge() ? 5000 / GAUGE.height : null"
        >
          <ng-content select="[chart-center]">
            @if (center(); as ring) {
              @if (large()) {
                <span class="font-semibold text-3xl text-ink tracking-tight tabular-nums">{{ ring.text }}</span>
                <span class="text-xs text-subtle mt-0.5">{{ ring.label }}</span>
              } @else {
                <span class="text-[11px] text-subtle">{{ ring.label }}</span>
                <span class="font-semibold text-ink tracking-tight tabular-nums" [class]="gauge() ? 'text-xl' : 'text-sm'">{{ ring.text }}</span>
              }
            }
          </ng-content>
        </div>
      </div>

      @if (legend() ?? rings().length > 1) {
        <ul data-legend class="flex flex-col w-fit text-[13px] mx-auto mt-5 gap-2">
          @for (ring of rings(); track ring.label; let index = $index) {
            <li class="flex items-center gap-2.5" (pointerenter)="active.set(index)" (pointerleave)="active.set(null)">
              <span data-swatch class="shrink-0 size-2.5 rounded-full" aria-hidden="true" [style.background]="ring.color"></span>
              <span class="flex-1 min-w-20 text-ink">{{ ring.label }}</span>
              <span class="font-semibold text-ink tabular-nums pl-4">{{ ring.text }}</span>
            </li>
          }
        </ul>
      }

      <div class="sr-only">
        <table>
          <caption>{{ label() }}</caption>
          <tbody>
            @for (ring of rings(); track ring.label) {
              <tr>
                <th scope="row">{{ ring.label }}</th>
                <td>{{ ring.text }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </figure>
  `,
})
export class UiRadialChart {
  protected readonly t = inject(UI_MESSAGES);

  readonly label = input.required<string>();
  readonly items = input.required<readonly UiRadialItem[]>();
  readonly max = input(100);
  readonly variant = input<UiRadialVariant>('ring');
  /** Grosor de cada anillo, en unidades de un lienzo de 100. */
  readonly thickness = input(5.5);
  readonly gap = input(4);
  readonly size = input(180);
  /** Por defecto, el valor como porcentaje del máximo. */
  readonly format = input<(value: number) => string>();
  /** Por defecto se muestra cuando hay más de un anillo. */
  readonly legend = input<boolean>();

  protected readonly GAUGE = GAUGE;
  protected readonly active = signal<number | null>(null);
  protected readonly gauge = computed(() => this.variant() === 'gauge');
  /** Un solo anillo completo muestra el valor en grande, como el "75%" de HeroUI. */
  protected readonly large = computed(() => !this.gauge() && this.rings().length === 1);

  protected readonly rings = computed(() => {
    const [start, span] = this.gauge() ? [GAUGE.start, GAUGE.span] : [0, 360];
    const center = 50;
    const format = this.format();
    const percent = numberFormat(this.t.locale);
    const items = this.items().slice(0, SERIES_COLORS.length);
    // El primer elemento va adentro: el último ocupa el anillo exterior.
    const ringOf = (index: number) => items.length - 1 - index;

    return items
      .map((item, index) => ({ item, index, radius: OUTER - this.thickness() / 2 - ringOf(index) * (this.thickness() + this.gap()) }))
      .filter(({ radius }) => radius > this.thickness() / 2)
      .map(({ item, index, radius }) => {
        const max = item.max ?? this.max();
        const ratio = max > 0 ? Math.min(1, Math.max(0, item.value / max)) : 0;

        return {
          label: item.label,
          value: item.value,
          color: seriesColor(item, index),
          text: format ? format(item.value) : `${percent(Math.round(ratio * 100))}%`,
          track: arcLine(50, center, radius, start, start + span),
          progress: ratio > 0 ? arcLine(50, center, radius, start, start + span * ratio) : '',
        };
      });
  });

  protected onKeydown(event: KeyboardEvent): void {
    const count = this.rings().length;
    const current = this.active() ?? -1;
    const targets: Record<string, number | null> = {
      ArrowRight: (current + 1) % count,
      ArrowDown: (current + 1) % count,
      ArrowLeft: (current - 1 + count) % count,
      ArrowUp: (current - 1 + count) % count,
      Escape: null,
    };
    if (!count || !(event.key in targets)) return;

    event.preventDefault();
    this.active.set(targets[event.key]);
  }

  protected readonly center = computed(() => this.rings()[this.active() ?? 0] ?? null);
}
