import { TestBed } from '@angular/core/testing';

import { UiComposedChart } from './composed-chart';

async function render(inputs: Record<string, unknown>) {
  const fixture = TestBed.createComponent(UiComposedChart);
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

describe('UiComposedChart', () => {
  it('mixes bars and lines in a composed chart', async () => {
    const { element } = await render({
      series: [
        { name: 'Ventas', values: [10, 20, 30] },
        { name: 'Meta', values: [15, 15, 15], type: 'line' },
      ],
    });

    expect(element.querySelectorAll('[data-bar]').length).toBe(3);
    expect(element.querySelectorAll('[data-line]').length).toBe(1);
  });
});
