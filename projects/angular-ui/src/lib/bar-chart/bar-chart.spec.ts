import { TestBed } from '@angular/core/testing';

import { UiBarChart } from './bar-chart';

async function render(inputs: Record<string, unknown>) {
  const fixture = TestBed.createComponent(UiBarChart);
  const all = {
    label: 'Ventas',
    categories: ['Ene', 'Feb', 'Mar'],
    series: [
      { name: 'Online', values: [10, 20, 30] },
      { name: 'Tienda', values: [30, 20, 10] },
    ],
    ...inputs,
  };
  for (const [name, value] of Object.entries(all)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();
  return { fixture, element: fixture.nativeElement as HTMLElement };
}

const press = async (element: HTMLElement, key: string, fixture: { whenStable(): Promise<unknown> }) => {
  element.querySelector('[role="group"]')!.dispatchEvent(new KeyboardEvent('keydown', { key }));
  await fixture.whenStable();
};

describe('UiBarChart', () => {
  it('groups one bar per series, or stacks them in a single column', async () => {
    const grouped = await render({});
    const stacked = await render({ stacked: true });

    expect(grouped.element.querySelectorAll('[data-column]')[0].children.length).toBe(2);
    expect(stacked.element.querySelectorAll('[data-column]')[0].children.length).toBe(1);

    const [first, second] = [...stacked.element.querySelectorAll<HTMLElement>('[data-column]')[0].querySelectorAll<HTMLElement>('[data-bar]')];
    expect(first.style.bottom).toBe('0%');
    expect(second.style.bottom).toBe(first.style.height);
    expect(second.className).toContain('rounded-t-[4px]');
    expect(first.className).not.toContain('rounded-t-[4px]');
  });

  it('lays bars on their side and walks them with the up and down arrows', async () => {
    const { fixture, element } = await render({ orientation: 'horizontal' });
    const bar = element.querySelector<HTMLElement>('[data-bar]')!;

    expect(bar.style.width).not.toBe('');
    expect(bar.style.height).toBe('');

    await press(element, 'ArrowDown', fixture);
    await press(element, 'ArrowDown', fixture);
    expect(element.querySelector('[role="status"]')!.textContent).toContain('Feb');
  });

  it('uses the color each series brings and shows the legend for several series', async () => {
    const { element } = await render({
      series: [
        { name: 'Este año', values: [1, 2, 3] },
        { name: 'Año pasado', values: [1, 1, 1], color: 'var(--color-line-strong)' },
      ],
    });
    const bars = [...element.querySelectorAll<HTMLElement>('[data-column]')[0].querySelectorAll<HTMLElement>('[data-bar]')];

    expect(bars[0].style.background).toContain('--color-chart-1');
    expect(bars[1].style.background).toContain('--color-line-strong');
    expect(element.querySelectorAll('ul li').length).toBe(2);
  });

  it('shows a tooltip with every series of the active category', async () => {
    const { fixture, element } = await render({});

    await press(element, 'End', fixture);
    const tooltip = element.querySelector('[role="status"]')!;

    expect(tooltip.querySelector('ui-chart-tooltip')).not.toBeNull();
    expect(tooltip.textContent).toContain('Mar');
    expect([...tooltip.querySelectorAll('li')].map((item) => item.textContent?.replace(/\s+/g, ''))).toEqual(['Online30', 'Tienda10']);
    expect(element.querySelector('[data-cursor]')).not.toBeNull();
  });

  it('draws a single series as thin pills, like HeroUI', async () => {
    const { element } = await render({ series: [{ name: 'Ventas', values: [10, 20, 30] }] });
    const bar = element.querySelector<HTMLElement>('[data-bar]')!;

    expect(bar.className).toContain('rounded-full');
    expect(bar.parentElement!.className).toContain('w-4');
  });

  it('hides axes, grid and legend as a sparkline', async () => {
    const { element } = await render({ sparkline: true });

    expect(element.querySelector('[data-grid]')).toBeNull();
    expect(element.querySelector('ul')).toBeNull();
    expect(element.querySelectorAll('tbody tr').length).toBe(3);
  });

  it('puts the legend above the plot and formats the tooltip on request', async () => {
    const { fixture, element } = await render({
      tooltipLabel: (month: string) => `${month} 2026`,
      tooltipFormat: (value: number) => `$${value}`,
    });

    const legend = element.querySelector('[data-legend]')!;
    expect(legend.compareDocumentPosition(element.querySelector('[role="group"]')!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(legend.querySelector('span')!.className).toContain('rounded-full');

    await press(element, 'Home', fixture);
    const tooltip = element.querySelector('[role="status"]')!.textContent!;
    expect(tooltip).toContain('Ene 2026');
    expect(tooltip).toContain('$10');
  });
});
