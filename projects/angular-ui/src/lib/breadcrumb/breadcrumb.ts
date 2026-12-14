import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { UI_DROPDOWN_MENU } from '../dropdown-menu/dropdown-menu';

export interface UiBreadcrumbItem {
  label: string;
  link?: string;
}

export type UiBreadcrumbSeparator = 'chevron' | 'slash';

interface Crumb {
  item?: UiBreadcrumbItem;
  hidden: readonly UiBreadcrumbItem[];
}

@Component({
  selector: 'ui-breadcrumb',
  imports: [RouterLink, UI_DROPDOWN_MENU],
  templateUrl: './breadcrumb.html',
  host: { class: 'block' },
})
export class UiBreadcrumb {
  readonly items = input.required<readonly UiBreadcrumbItem[]>();
  readonly separator = input<UiBreadcrumbSeparator>('chevron');
  readonly maxItems = input(0);
  readonly homeIcon = input(false);

  protected readonly crumbs = computed<Crumb[]>(() => {
    const items = this.items();
    const max = this.maxItems();
    const single = (item: UiBreadcrumbItem): Crumb => ({ item, hidden: [] });
    if (!max || max < 2 || items.length <= max) return items.map(single);

    const tail = items.slice(items.length - (max - 1));
    return [single(items[0]), { hidden: items.slice(1, items.length - tail.length) }, ...tail.map(single)];
  });
}
