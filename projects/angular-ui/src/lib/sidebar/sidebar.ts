import { NgTemplateOutlet } from '@angular/common';
import {
  afterRenderEffect,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  model,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';

import { UI_DROPDOWN_MENU } from '../dropdown-menu/dropdown-menu';
import { UI_MESSAGES } from '../i18n/messages';
import { UiTooltip } from '../tooltip/tooltip';

export interface UiSidebarLink {
  label: string;
  link: string;
}

export interface UiSidebarItem {
  label: string;
  icon: string;
  link?: string;
  badge?: string | number;
  children?: readonly UiSidebarLink[];
}

export interface UiSidebarSection {
  label?: string;
  items: readonly UiSidebarItem[];
}

export type UiSidebarVariant = 'default' | 'dark';

interface SidebarStyle {
  panel: string;
  muted: string;
  item: string;
  active: string;
  line: string;
}

const VARIANTS: Record<UiSidebarVariant, SidebarStyle> = {
  default: {
    panel: 'text-ink border-line bg-surface',
    muted: 'text-subtle',
    item: 'text-body [&>svg]:text-subtle hover:text-ink hover:bg-surface-muted hover:[&>svg]:text-ink',
    active: 'font-semibold text-ink bg-surface-muted [&>svg]:text-ink [&>svg]:stroke-[2.2]',
    line: 'border-line',
  },
  dark: {
    panel: 'text-on-inverse border-inverse bg-inverse',
    muted: 'text-faint',
    item: 'text-on-inverse-muted [&>svg]:text-faint hover:text-on-inverse hover:bg-on-inverse/10 hover:[&>svg]:text-on-inverse',
    active: 'font-semibold text-on-inverse bg-on-inverse/10 [&>svg]:text-on-inverse [&>svg]:stroke-[2.2]',
    line: 'border-on-inverse/10',
  },
};

const MOBILE_QUERY = '(max-width: 767px)';

@Component({
  selector: 'ui-sidebar',
  imports: [NgTemplateOutlet, RouterLink, UiTooltip, UI_DROPDOWN_MENU],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  host: { class: 'block shrink-0' },
})
export class UiSidebar {
  protected readonly t = inject(UI_MESSAGES);
  readonly sections = input.required<readonly UiSidebarSection[]>();
  readonly variant = input<UiSidebarVariant>('default');
  readonly showLabels = input(false);
  readonly collapsed = model(false);
  readonly mobileOpen = model(false);

  private readonly router = inject(Router);
  private readonly drawer = viewChild<ElementRef<HTMLDialogElement>>('drawer');
  private readonly expanded = signal<ReadonlySet<string>>(new Set());

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly isMobile = signal(false);
  protected readonly compact = computed(() => this.collapsed() && !this.isMobile());
  protected readonly look = computed(() => VARIANTS[this.variant()]);

  constructor() {
    const media = window.matchMedia?.(MOBILE_QUERY);
    if (media) {
      const update = () => this.isMobile.set(media.matches);
      update();
      media.addEventListener('change', update);
      inject(DestroyRef).onDestroy(() => media.removeEventListener('change', update));
    }

    afterRenderEffect(() => {
      const open = this.mobileOpen();
      const drawer = this.drawer()?.nativeElement;
      untracked(() => {
        if (!drawer || open === drawer.open) return;
        if (!open) drawer.close?.();
        else if (drawer.showModal) drawer.showModal();
        else drawer.setAttribute('open', '');
      });
    });
  }

  toggle(): void {
    if (this.isMobile()) this.mobileOpen.update((open) => !open);
    else this.collapsed.update((collapsed) => !collapsed);
  }

  protected isActive(link?: string): boolean {
    if (!link) return false;
    const path = this.url().split(/[?#]/)[0];
    return link === '/' ? path === '/' : path === link || path.startsWith(`${link}/`);
  }

  protected hasActiveChild(item: UiSidebarItem): boolean {
    return !!item.children?.some((child) => this.isActive(child.link));
  }

  protected isExpanded(item: UiSidebarItem): boolean {
    return this.expanded().has(item.label) !== this.hasActiveChild(item);
  }

  protected toggleItem(item: UiSidebarItem): void {
    this.expanded.update((current) => {
      const next = new Set(current);
      if (!next.delete(item.label)) next.add(item.label);
      return next;
    });
  }

  protected onBackdrop(event: Event): void {
    if (event.target === this.drawer()?.nativeElement) this.mobileOpen.set(false);
  }
}
