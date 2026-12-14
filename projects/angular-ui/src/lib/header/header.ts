import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { UI_DROPDOWN_MENU } from '../dropdown-menu/dropdown-menu';
import { UI_MESSAGES } from '../i18n/messages';

export interface UiHeaderLink {
  label: string;
  link: string;
}

export type UiHeaderVariant = 'default' | 'floating' | 'dark';

interface HeaderStyle {
  host: string;
  bar: string;
  link: string;
  active: string;
  button: string;
  divider: string;
  list: string;
}

const VARIANTS: Record<UiHeaderVariant, HeaderStyle> = {
  default: {
    host: '',
    bar: 'px-4 sm:px-6 border-b border-line bg-surface',
    link: 'text-ink hover:bg-surface/70',
    active: '!bg-surface shadow-sm',
    button: 'text-ink hover:bg-surface-muted',
    divider: 'bg-line',
    list: 'bg-surface-muted',
  },
  floating: {
    host: 'px-3 pt-3',
    bar: 'px-4 rounded-full shadow-[0_8px_24px_-14px_rgb(0_0_0/0.25)] border border-line bg-surface',
    link: 'text-ink hover:bg-surface/70',
    active: '!bg-surface shadow-sm',
    button: 'text-ink hover:bg-surface-muted',
    divider: 'bg-line',
    list: 'bg-surface-muted',
  },
  dark: {
    host: '',
    bar: 'text-on-inverse px-4 sm:px-6 bg-inverse',
    link: 'text-on-inverse hover:bg-on-inverse/10',
    active: '!text-ink !bg-surface',
    button: 'text-on-inverse hover:bg-on-inverse/10',
    divider: 'bg-on-inverse/20',
    list: 'bg-on-inverse/10',
  },
};

@Component({
  selector: 'ui-header',
  imports: [RouterLink, RouterLinkActive, UI_DROPDOWN_MENU],
  templateUrl: './header.html',
  host: { '[class]': 'hostClasses()' },
})
export class UiHeader {
  protected readonly t = inject(UI_MESSAGES);
  readonly links = input<readonly UiHeaderLink[]>([]);
  readonly variant = input<UiHeaderVariant>('default');
  readonly sticky = input(true);
  readonly menuButton = input(false);
  readonly menu = output<void>();

  protected readonly look = computed(() => VARIANTS[this.variant()]);
  protected readonly hostClasses = computed(() => `block ${this.look().host}${this.sticky() ? ' sticky top-0 z-40' : ''}`);
}
