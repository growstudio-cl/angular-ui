import { Component, computed, ElementRef, inject, input, model } from '@angular/core';

export type UiChartFilterOption = string | { value: string; label: string };

/**
 * Botones segmentados para cambiar el período o la vista de un gráfico (1S, 1M, 1A…).
 * Pensado para el encabezado de la tarjeta: `<ui-chart-filter card-action … />`.
 */
@Component({
  selector: 'ui-chart-filter',
  host: {
    role: 'radiogroup',
    class: 'inline-flex shrink-0 p-1 rounded-full gap-0.5 bg-surface-muted',
    '[attr.aria-label]': 'label()',
    '(keydown)': 'onKeydown($event)',
  },
  template: `
    @for (option of normalized(); track option.value) {
      @let selected = option.value === value();
      <button
        type="button"
        role="radio"
        class="h-6 font-medium text-xs whitespace-nowrap px-3 rounded-full transition-colors cursor-pointer"
        [class]="selected ? 'text-ink shadow-xs bg-surface' : 'text-subtle hover:text-ink'"
        [attr.aria-checked]="selected"
        [tabIndex]="selected ? 0 : -1"
        (click)="value.set(option.value)"
      >
        {{ option.label }}
      </button>
    }
  `,
})
export class UiChartFilter {
  readonly options = input.required<readonly UiChartFilterOption[]>();
  readonly value = model('');
  /** Nombre del grupo para lectores de pantalla. */
  readonly label = input<string>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly normalized = computed(() =>
    this.options().map((option) => (typeof option === 'string' ? { value: option, label: option } : option)),
  );

  protected onKeydown(event: KeyboardEvent): void {
    const options = this.normalized();
    const current = Math.max(0, options.findIndex((option) => option.value === this.value()));
    const targets: Record<string, number> = {
      ArrowRight: (current + 1) % options.length,
      ArrowDown: (current + 1) % options.length,
      ArrowLeft: (current - 1 + options.length) % options.length,
      ArrowUp: (current - 1 + options.length) % options.length,
      Home: 0,
      End: options.length - 1,
    };
    if (!(event.key in targets)) return;

    event.preventDefault();
    const index = targets[event.key];
    this.value.set(options[index].value);
    this.host.nativeElement.querySelectorAll<HTMLButtonElement>('button')[index]?.focus();
  }
}
