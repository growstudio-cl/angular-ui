import { Component, computed, inject, input, output, signal } from '@angular/core';

import { UI_MESSAGES } from '../i18n/messages';

export type UiAlertVariant = 'default' | 'info' | 'success' | 'warning' | 'danger';

const VARIANTS: Record<UiAlertVariant, { box: string; text: string; icon: string }> = {
  default: {
    box: 'border-line bg-surface',
    text: 'text-ink',
    icon: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 16v-4M12 8h.01',
  },
  info: {
    box: 'border-info-line bg-info-soft',
    text: 'text-info-ink',
    icon: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 16v-4M12 8h.01',
  },
  success: {
    box: 'border-success-line bg-success-soft',
    text: 'text-success-ink',
    icon: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM8.5 12.5l2.5 2.5 4.5-5',
  },
  warning: {
    box: 'border-warning-line bg-warning-soft',
    text: 'text-warning-ink',
    icon: 'M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z',
  },
  danger: {
    box: 'border-danger-line bg-danger-soft',
    text: 'text-danger-ink',
    icon: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 8v4M12 16h.01',
  },
};

@Component({
  selector: 'ui-alert',
  templateUrl: './alert.html',
  host: {
    '[class]': 'classes()',
    '[attr.role]': "variant() === 'danger' ? 'alert' : 'status'",
    '[attr.title]': 'null',
  },
})
export class UiAlert {
  protected readonly t = inject(UI_MESSAGES);
  readonly title = input.required<string>();
  readonly description = input('');
  readonly variant = input<UiAlertVariant>('default');
  readonly icon = input(true);
  readonly dismissible = input(false);
  readonly dismissed = output<void>();

  protected readonly closed = signal(false);
  protected readonly look = computed(() => VARIANTS[this.variant()]);
  protected readonly classes = computed(() =>
    this.closed() ? 'hidden' : `flex items-start w-full p-4 rounded-xl gap-3 border ${this.look().box}`,
  );

  protected close(): void {
    this.closed.set(true);
    this.dismissed.emit();
  }
}
