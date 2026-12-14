import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { UiCell, UiDataColumn, UiDataTable, UiRowAction } from './data-table';

interface Order {
  id: string;
  customer: string;
  total: number;
}

@Component({
  imports: [UiDataTable, UiCell],
  template: `
    <ui-data-table
      label="Pedidos"
      [columns]="columns"
      [rows]="rows()"
      [actions]="actions"
      [searchable]="true"
      [selectable]="true"
      [loading]="loading()"
      [columnToggle]="true"
      [paginated]="paginated()"
      [pageSizes]="[2, 10]"
      [manual]="manual()"
      [total]="total()"
      emptyText="Todavía no tienes pedidos"
      [(page)]="page"
      [(search)]="search"
      [(selected)]="selected"
      [(pageSize)]="pageSize"
    >
      <ng-template uiCell="customer" let-row><strong>{{ row.customer }}</strong></ng-template>
    </ui-data-table>
  `,
})
class Host {
  readonly columns: UiDataColumn<Order>[] = [
    { key: 'customer', label: 'Cliente', sortable: true },
    { key: 'total', label: 'Total', sortable: true, align: 'end', bold: true, format: (row) => `$${row.total}` },
  ];
  readonly rows = signal<Order[]>([
    { id: '1', customer: 'Ana', total: 900 },
    { id: '2', customer: 'Álvaro', total: 50 },
    { id: '3', customer: 'Berta', total: 1200 },
  ]);
  readonly removed: string[] = [];
  readonly actions: UiRowAction<Order>[] = [{ label: 'Eliminar', danger: true, run: (row) => this.removed.push(row.id) }];
  readonly loading = signal(false);
  readonly selected = signal<readonly string[]>([]);
  readonly pageSize = signal(10);
  readonly page = signal(1);
  readonly search = signal('');
  readonly paginated = signal(true);
  readonly manual = signal(false);
  readonly total = signal(0);
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  const element = fixture.nativeElement as HTMLElement;
  const button = (text: string) =>
    [...element.querySelectorAll('button')].find((item) => item.textContent?.trim() === text)!;
  const names = () => [...element.querySelectorAll('tbody strong')].map((item) => item.textContent);
  const type = async (value: string) => {
    const input = element.querySelector<HTMLInputElement>('input[type="search"]')!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  };
  const click = async (target: HTMLElement) => {
    target.click();
    await fixture.whenStable();
  };
  return { fixture, host: fixture.componentInstance, element, button, names, type, click };
}

describe('UiDataTable', () => {
  it('renders custom and formatted cells', async () => {
    const { element, names } = await setup();

    expect(names()).toEqual(['Ana', 'Álvaro', 'Berta']);
    expect(element.textContent).toContain('$900');
    expect(element.querySelectorAll('td.font-semibold')).toHaveLength(3);
  });

  it('cycles the sort and compares numbers as numbers', async () => {
    const { element, button, names, click } = await setup();

    await click(button('Total'));
    expect(names()).toEqual(['Álvaro', 'Ana', 'Berta']);
    expect(element.querySelector('th[aria-sort="ascending"]')).not.toBeNull();

    await click(button('Total'));
    expect(names()).toEqual(['Berta', 'Ana', 'Álvaro']);

    await click(button('Total'));
    expect(names()).toEqual(['Ana', 'Álvaro', 'Berta']);
    expect(element.querySelector('th[aria-sort]')).toBeNull();
  });

  it('searches ignoring accents and explains an empty result', async () => {
    const { element, names, type } = await setup();

    await type('alv');
    expect(names()).toEqual(['Álvaro']);

    await type('zzz');
    expect(names()).toEqual([]);
    expect(element.textContent).toContain('Sin resultados para "zzz"');
  });

  it('paginates and returns to the first page when searching', async () => {
    const { fixture, element, button, names, type, click, host } = await setup();
    host.pageSize.set(2);
    await fixture.whenStable();

    await click(button('Siguiente'));
    expect(names()).toEqual(['Berta']);
    expect(element.textContent).toContain('Página 2 de 2');

    await type('a');
    expect(element.textContent).toContain('Página 1 de 2');
  });

  it('selects one row or the whole page', async () => {
    const { element, click, host } = await setup();
    const boxes = () => [...element.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];

    await click(boxes()[1]);
    expect(host.selected()).toEqual(['1']);
    expect(boxes()[0].indeterminate).toBe(true);
    expect(element.textContent).toContain('1 fila seleccionada');

    await click(boxes()[0]);
    expect(host.selected()).toEqual(['1', '2', '3']);

    await click(boxes()[0]);
    expect(host.selected()).toEqual([]);
  });

  it('runs a row action from its menu', async () => {
    const { element, click, host } = await setup();

    await click(element.querySelector<HTMLButtonElement>('button[aria-label="Acciones de Ana"]')!);
    await click(element.querySelector<HTMLButtonElement>('[role="menuitem"]')!);

    expect(host.removed).toEqual(['1']);
    expect(element.querySelector('[role="menu"]')).toBeNull();
  });

  it('shows placeholders while loading', async () => {
    const { fixture, element, names, host } = await setup();
    host.loading.set(true);
    await fixture.whenStable();

    expect(names()).toEqual([]);
    expect(element.querySelector('table')!.getAttribute('aria-busy')).toBe('true');
    expect(element.querySelector('ui-skeleton')).not.toBeNull();
  });

  it('hides and shows columns from the menu', async () => {
    const { element, button, click } = await setup();
    const headers = () => [...element.querySelectorAll('thead th')].map((item) => item.textContent?.trim());
    const total = () =>
      [...element.querySelectorAll<HTMLButtonElement>('[role="menuitemcheckbox"]')].find(
        (item) => item.textContent?.trim() === 'Total',
      )!;

    await click(button('Columnas'));
    await click(total());
    expect(headers()).not.toContain('Total');
    expect(element.textContent).not.toContain('$900');

    await click(total());
    expect(headers()).toContain('Total');
  });

  it('changes the page size from its menu and goes back to the first page', async () => {
    const { element, button, names, click, host } = await setup();

    await click(button('10 por página'));
    await click(button('2 filas'));
    expect(host.pageSize()).toBe(2);
    expect(names()).toEqual(['Ana', 'Álvaro']);

    await click(button('Siguiente'));
    await click(button('Anterior'));
    expect(element.textContent).toContain('Página 1 de 2');
  });

  it('shows every row without footer when pagination is off', async () => {
    const { fixture, element, names, host } = await setup();
    host.pageSize.set(2);
    host.paginated.set(false);
    await fixture.whenStable();

    expect(names()).toHaveLength(3);
    expect(element.textContent).not.toContain('por página');
  });

  it('leaves search, sorting and pages to the server in manual mode', async () => {
    const { fixture, element, button, names, type, click, host } = await setup();
    host.manual.set(true);
    host.total.set(40);
    await fixture.whenStable();

    await type('zzz');
    expect(host.search()).toBe('zzz');
    expect(names()).toEqual(['Ana', 'Álvaro', 'Berta']);

    await click(button('Total'));
    expect(names()).toEqual(['Ana', 'Álvaro', 'Berta']);

    await click(button('Siguiente'));
    expect(host.page()).toBe(2);
    expect(element.textContent).toContain('Página 2 de 4');
    expect(element.textContent).toContain('40 resultados');
  });

  it('shows the empty message when there is no data', async () => {
    const { fixture, element, host } = await setup();
    host.rows.set([]);
    await fixture.whenStable();

    expect(element.querySelector('tbody')!.textContent).toContain('Todavía no tienes pedidos');
    expect(element.querySelector('tbody svg')).not.toBeNull();
    expect(element.textContent).not.toContain('por página');
  });
});
