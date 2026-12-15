import { TestBed } from '@angular/core/testing';

import { UiAreaChart } from './area-chart';

async function render(inputs: Record<string, unknown>) {
  const fixture = TestBed.createComponent(UiAreaChart);
  const all = {
    label: 'Visitas',
    categories: ['Lun', 'Mar', 'Mié'],
    series: [
      { name: 'Esta semana', values: [10, 20, 30] },
      { name: 'Semana pasada', values: [5, 15, 25], dashed: true },
    ],
    ...inputs,
  };
  for (const [name, value] of Object.entries(all)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();
  return { fixture, element: fixture.nativeElement as HTMLElement };
}

describe('UiAreaChart', () => {
  it('fills areas with their own gradient and stacks them', async () => {
    const { element } = await render({ stacked: true });
    const areas = [...element.querySelectorAll('[data-area]')];
    const gradients = [...element.querySelectorAll('linearGradient')].map((gradient) => gradient.id);

    expect(areas.length).toBe(2);
    expect(gradients.length).toBe(2);
    expect(areas[1].getAttribute('fill')).toBe(`url(#${gradients[1]})`);
    // El tope de la segunda área es la suma de ambas: 30 + 25 llega a 55, sobre un máximo de 60.
    expect(Number(element.querySelectorAll('[data-line]')[1].getAttribute('d')!.split(' ').pop())).toBeCloseTo(100 - (55 / 60) * 100);
  });
});
