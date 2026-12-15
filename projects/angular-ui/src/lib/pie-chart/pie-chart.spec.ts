import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { UiPieChart } from './pie-chart';

async function render<T>(component: Type<T>, inputs: Record<string, unknown>) {
  const fixture = TestBed.createComponent(component);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();
  return { fixture, element: fixture.nativeElement as HTMLElement };
}

const items = [
  { label: 'Búsqueda', value: 60 },
  { label: 'Directo', value: 30 },
  { label: 'Email', value: 10 },
];

describe('UiPieChart', () => {
  it('draws a donut with the total in the center', async () => {
    const { element } = await render(UiPieChart, { label: 'Visitas', items, totalLabel: 'Visitas' });

    expect(element.querySelectorAll('[data-slice]').length).toBe(3);
    expect(element.textContent).toContain('100');
    expect(element.textContent).toContain('60%');
    expect(element.querySelector('[data-slice]')!.getAttribute('d')).not.toContain('L50 50');
    expect(element.querySelector('[data-slice]')!.getAttribute('stroke-linecap')).toBe('round');
  });

  it('draws a pie when there is no hole, and a breakdown on request', async () => {
    const { element } = await render(UiPieChart, { label: 'Visitas', items, innerRadius: 0, legend: 'breakdown' });

    expect(element.querySelector('[data-slice]')!.getAttribute('d')).toContain('L50 50');
    expect(element.querySelectorAll('[data-share]').length).toBe(3);
  });

  it('walks the slices with the arrows and shows the legend below', async () => {
    const { fixture, element } = await render(UiPieChart, { label: 'Visitas', items, legend: 'values' });

    expect(element.querySelector('[data-legend]')!.compareDocumentPosition(element.querySelector('svg')!) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
    expect(element.querySelector('[data-legend]')!.textContent).toContain('Búsqueda (60)');
    const group = element.querySelector('[role="group"]')!;
    group.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    group.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await fixture.whenStable();

    expect(element.querySelector('[role="status"]')!.textContent).toContain('Directo');
    expect(element.querySelectorAll('[data-slice]')[0].getAttribute('opacity')).toBe('0.35');
  });

  it('draws a second ring inside for a nested donut', async () => {
    const { element } = await render(UiPieChart, {
      label: 'Ventas',
      items,
      innerItems: [
        { label: 'Ropa', value: 70 },
        { label: 'Accesorios', value: 30 },
      ],
    });

    expect(element.querySelectorAll('[data-slice]').length).toBe(5);
    expect(element.querySelectorAll('[data-swatch]').length).toBe(5);
  });
});
