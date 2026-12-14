import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, contentChildren, Directive, inject, input, model, TemplateRef } from '@angular/core';

import { UiButton } from '../button/button';
import { UiCheckbox } from '../checkbox/checkbox';
import { UI_DROPDOWN_MENU } from '../dropdown-menu/dropdown-menu';
import { FIELD_CLASSES } from '../field-classes';
import { UI_MESSAGES } from '../i18n/messages';
import { UiSkeleton } from '../skeleton/skeleton';

export interface UiDataColumn<T> {
  key: string;
  label: string;
  value?: (row: T) => string | number | null | undefined;
  format?: (row: T) => string;
  sortable?: boolean;
  hideable?: boolean;
  align?: 'start' | 'end';
  bold?: boolean;
}

export interface UiDataSort {
  key: string;
  direction: 'asc' | 'desc';
}

export interface UiRowAction<T> {
  label: string;
  run: (row: T) => void;
  danger?: boolean;
  disabled?: (row: T) => boolean;
}


function normalize(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

@Directive({
  selector: 'ng-template[uiCell]',
})
export class UiCell {
  readonly key = input.required<string>({ alias: 'uiCell' });
  readonly template = inject(TemplateRef);
}

@Component({
  selector: 'ui-data-table',
  imports: [NgTemplateOutlet, UiButton, UiCheckbox, UiSkeleton, UI_DROPDOWN_MENU],
  templateUrl: './data-table.html',
  host: { class: 'block text-ink' },
})
export class UiDataTable<T> {
  protected readonly t = inject(UI_MESSAGES);
  private readonly collator = new Intl.Collator(this.t.locale, { numeric: true, sensitivity: 'base' });
  readonly label = input.required<string>();
  readonly columns = input.required<readonly UiDataColumn<T>[]>();
  readonly rows = input.required<readonly T[]>();
  readonly rowId = input<(row: T) => string>((row) => String((row as { id: unknown }).id));
  readonly actions = input<readonly UiRowAction<T>[]>([]);
  readonly searchable = input(false);
  readonly searchPlaceholder = input<string>();
  readonly selectable = input(false);
  readonly columnToggle = input(false);
  readonly paginated = input(true);
  readonly pageSizes = input<readonly number[]>([10, 20, 50]);
  readonly loading = input(false);
  readonly emptyText = input<string>();
  readonly manual = input(false);
  readonly total = input(0);

  readonly search = model('');
  readonly sort = model<UiDataSort | null>(null);
  readonly page = model(1);
  readonly pageSize = model(10);
  readonly selected = model<readonly string[]>([]);
  readonly hidden = model<readonly string[]>([]);

  private readonly cells = contentChildren(UiCell);

  protected readonly searchClasses = `h-9 ${FIELD_CLASSES} pl-9`;
  protected readonly templates = computed(() => new Map(this.cells().map((cell) => [cell.key(), cell.template])));
  protected readonly visibleColumns = computed(() => this.columns().filter((column) => !this.hidden().includes(column.key)));
  protected readonly hideableColumns = computed(() => this.columns().filter((column) => column.hideable !== false));
  protected readonly columnCount = computed(
    () => this.visibleColumns().length + (this.selectable() ? 1 : 0) + (this.actions().length ? 1 : 0),
  );

  private readonly filtered = computed(() => {
    const query = normalize(this.search().trim());
    if (this.manual() || !query) return this.rows();
    return this.rows().filter((row) => this.columns().some((column) => normalize(this.text(column, row)).includes(query)));
  });

  private readonly sorted = computed(() => {
    const sort = this.sort();
    const column = this.columns().find((item) => item.key === sort?.key);
    if (this.manual() || !sort || !column) return this.filtered();

    const factor = sort.direction === 'asc' ? 1 : -1;
    return [...this.filtered()].sort((a, b) => {
      const first = this.raw(column, a);
      const second = this.raw(column, b);
      const order =
        typeof first === 'number' && typeof second === 'number'
          ? first - second
          : this.collator.compare(String(first ?? ''), String(second ?? ''));
      return order * factor;
    });
  });

  protected readonly totalRows = computed(() => (this.manual() ? this.total() : this.filtered().length));
  protected readonly pageCount = computed(() =>
    this.paginated() ? Math.max(1, Math.ceil(this.totalRows() / this.pageSize())) : 1,
  );
  protected readonly currentPage = computed(() => Math.min(Math.max(1, this.page()), this.pageCount()));

  protected readonly pageRows = computed(() => {
    if (this.manual() || !this.paginated()) return this.sorted();
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.sorted().slice(start, start + this.pageSize());
  });

  private readonly selectedSet = computed(() => new Set(this.selected()));
  private readonly pageIds = computed(() => this.pageRows().map((row) => this.rowId()(row)));
  protected readonly selectedCount = computed(() => {
    if (this.manual()) return this.selected().length;
    return this.rows().filter((row) => this.selectedSet().has(this.rowId()(row))).length;
  });
  protected readonly allSelected = computed(
    () => this.pageIds().length > 0 && this.pageIds().every((id) => this.selectedSet().has(id)),
  );
  protected readonly someSelected = computed(
    () => !this.allSelected() && this.pageIds().some((id) => this.selectedSet().has(id)),
  );

  protected readonly skeletonRows = computed(() => Array.from({ length: Math.min(this.pageSize(), 5) }, (_, index) => index));

  protected text(column: UiDataColumn<T>, row: T): string {
    return column.format?.(row) ?? String(this.raw(column, row) ?? '');
  }

  protected rowName(row: T): string {
    const first = this.columns()[0];
    return first ? this.text(first, row) : this.rowId()(row);
  }

  protected isSelected(row: T): boolean {
    return this.selectedSet().has(this.rowId()(row));
  }

  protected ariaSort(column: UiDataColumn<T>): 'ascending' | 'descending' | null {
    const sort = this.sort();
    if (sort?.key !== column.key) return null;
    return sort.direction === 'asc' ? 'ascending' : 'descending';
  }

  protected toggleSort(column: UiDataColumn<T>): void {
    const sort = this.sort();
    if (sort?.key !== column.key) this.sort.set({ key: column.key, direction: 'asc' });
    else this.sort.set(sort.direction === 'asc' ? { key: column.key, direction: 'desc' } : null);
    this.page.set(1);
  }

  protected onSearch(query: string): void {
    this.search.set(query);
    this.page.set(1);
  }

  protected setPageSize(size: number): void {
    this.pageSize.set(size);
    this.page.set(1);
  }

  protected goTo(page: number): void {
    this.page.set(page);
  }

  protected toggleRow(row: T, checked: boolean): void {
    this.setSelected([this.rowId()(row)], checked);
  }

  protected togglePage(checked: boolean): void {
    this.setSelected(this.pageIds(), checked);
  }

  protected clearSelection(): void {
    this.selected.set([]);
  }

  protected toggleColumn(key: string, visible: boolean): void {
    this.hidden.update((hidden) => (visible ? hidden.filter((item) => item !== key) : [...hidden, key]));
  }

  private setSelected(ids: readonly string[], checked: boolean): void {
    const next = new Set(this.selected());
    for (const id of ids) {
      if (checked) next.add(id);
      else next.delete(id);
    }
    this.selected.set([...next]);
  }

  private raw(column: UiDataColumn<T>, row: T): string | number | null | undefined {
    return column.value ? column.value(row) : (row as Record<string, string | number | null | undefined>)[column.key];
  }
}
