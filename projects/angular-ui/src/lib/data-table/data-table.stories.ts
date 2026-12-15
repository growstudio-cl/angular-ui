import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { ToastService } from '../toast/toast.service';
import { UiToaster } from '../toast/toaster';
import { UiDataColumn, UiDataSort, UiDataTable, UiRowAction } from './data-table';

interface Order {
  id: string;
  customer: string;
  email: string;
  total: number;
  date: string;
}

const CUSTOMERS = ['Emma Johnson', 'Liam Smith', 'Olivia Brown', 'Noah Davis', 'Ava Wilson', 'Lucas Miller', 'Mia Taylor', 'Ethan Moore'];
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const ORDERS: Order[] = Array.from({ length: 37 }, (_, index) => {
  const customer = CUSTOMERS[index % CUSTOMERS.length];
  return {
    id: `#${1000 + index}`,
    customer,
    email: `${customer.split(' ')[0].normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()}@email.com`,
    total: 19.9 + ((index * 7919) % 90000) / 100,
    date: `2026-${String((index % 12) + 1).padStart(2, '0')}-${String((index % 27) + 1).padStart(2, '0')}`,
  };
});

const COLUMNS: UiDataColumn<Order>[] = [
  { key: 'id', label: 'Order', sortable: true, hideable: false, bold: true },
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'email', label: 'Email' },
  { key: 'date', label: 'Date', sortable: true },
  { key: 'total', label: 'Total', sortable: true, align: 'end', bold: true, format: (order) => money.format(order.total) },
];

@Component({
  selector: 'app-data-table-demo',
  imports: [UiDataTable, UiButton, UiToaster],
  template: `
    <ui-data-table
      label="Orders"
      searchPlaceholder="Search orders or customers..."
      [columns]="columns"
      [rows]="orders()"
      [actions]="actions"
      [searchable]="true"
      [selectable]="true"
      [columnToggle]="true"
      [(selected)]="selected"
    >
      <ui-button table-bulk variant="outline" size="xs" (click)="remove(selected())">Delete</ui-button>
    </ui-data-table>
    <ui-toaster />
  `,
})
class FullDemo {
  private readonly toast = inject(ToastService);

  readonly columns = COLUMNS;
  readonly orders = signal(ORDERS);
  readonly selected = signal<readonly string[]>([]);
  readonly actions: UiRowAction<Order>[] = [
    { label: 'View details', run: (order) => this.toast.info(`Order ${order.id} from ${order.customer}`) },
    { label: 'Delete', danger: true, run: (order) => this.remove([order.id]) },
  ];

  remove(ids: readonly string[]): void {
    const previous = this.orders();
    this.orders.set(previous.filter((order) => !ids.includes(order.id)));
    this.selected.set([]);
    this.toast.success(ids.length === 1 ? 'Order deleted' : `${ids.length} orders deleted`, undefined, {
      actions: [{ label: 'Undo', run: () => this.orders.set(previous) }],
    });
  }
}

@Component({
  selector: 'app-data-table-server-demo',
  imports: [UiDataTable],
  template: `
    <ui-data-table
      label="Orders"
      [columns]="columns"
      [rows]="rows()"
      [total]="total"
      [manual]="true"
      [loading]="loading()"
      [searchable]="true"
      [(search)]="search"
      [(sort)]="sort"
      [(page)]="page"
      [(pageSize)]="pageSize"
    />
  `,
})
class ServerDemo {
  readonly columns = COLUMNS.filter((column) => column.key !== 'email').map((column) => ({ ...column, sortable: false }));
  readonly total = ORDERS.length;
  readonly search = signal('');
  readonly sort = signal<UiDataSort | null>(null);
  readonly page = signal(1);
  readonly pageSize = signal(10);
  private readonly request = computed(() => ({ page: this.page(), size: this.pageSize(), search: this.search() }));
  readonly loading = linkedSignal(() => {
    this.request();
    setTimeout(() => this.loading.set(false), 600);
    return true;
  });
  readonly rows = computed(() => {
    const { page, size } = this.request();
    return ORDERS.slice((page - 1) * size, page * size);
  });
}

const meta: Meta = {
  title: 'Components/Data Table',
  decorators: [moduleMetadata({ imports: [UiDataTable, FullDemo, ServerDemo] })],
  parameters: { layout: 'padded' },
};
export default meta;

export const Full: StoryObj = {
  render: () => ({ template: `<app-data-table-demo />` }),
};

export const Basic: StoryObj = {
  render: () => ({
    props: { columns: COLUMNS, rows: ORDERS.slice(0, 5) },
    template: `<ui-data-table label="Latest orders" [columns]="columns" [rows]="rows" [paginated]="false" />`,
  }),
};

export const Loading: StoryObj = {
  render: () => ({
    props: { columns: COLUMNS },
    template: `<ui-data-table label="Orders" [columns]="columns" [rows]="[]" [loading]="true" [searchable]="true" />`,
  }),
};

export const Empty: StoryObj = {
  render: () => ({
    props: { columns: COLUMNS },
    template: `<ui-data-table label="Orders" emptyText="You have no orders yet" [columns]="columns" [rows]="[]" />`,
  }),
};

export const ServerSide: StoryObj = {
  render: () => ({ template: `<app-data-table-server-demo />` }),
};
