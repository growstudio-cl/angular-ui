import { Component, computed, inject, input, linkedSignal } from '@angular/core';

import { UI_MESSAGES } from '../i18n/messages';

export type UiAvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type UiAvatarShape = 'circle' | 'square';
export type UiAvatarStatus = 'online' | 'busy' | 'offline';

const SIZES: Record<UiAvatarSize, string> = {
  xs: 'size-6 text-[10px]',
  sm: 'size-8 text-xs',
  md: 'size-10 text-[13px]',
  lg: 'size-12 text-base',
  xl: 'size-20 text-2xl',
};

const STATUS: Record<UiAvatarStatus, { dot: string }> = {
  online: { dot: 'bg-brand' },
  busy: { dot: 'bg-warning' },
  offline: { dot: 'bg-control-hover' },
};

@Component({
  selector: 'ui-avatar',
  templateUrl: './avatar.html',
  host: {
    '[class]': 'classes()',
    '[attr.role]': "'img'",
    '[attr.aria-label]': 'description()',
  },
})
export class UiAvatar {
  protected readonly t = inject(UI_MESSAGES);
  readonly name = input.required<string>();
  readonly src = input('');
  readonly size = input<UiAvatarSize>('md');
  readonly shape = input<UiAvatarShape>('circle');
  readonly status = input<UiAvatarStatus | null>(null);

  protected readonly statusStyle = STATUS;
  protected readonly failed = linkedSignal({ source: this.src, computation: () => false });
  protected readonly initials = computed(() =>
    this.name()
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join(''),
  );
  protected readonly description = computed(() => {
    const status = this.status();
    return status ? `${this.name()}, ${this.t.status[status]}` : this.name();
  });
  protected readonly radius = computed(() => (this.shape() === 'circle' ? 'rounded-full' : 'rounded-xl'));
  protected readonly classes = computed(
    () => `inline-flex shrink-0 font-semibold text-ink bg-surface-muted relative ${SIZES[this.size()]} ${this.radius()}`,
  );
}
