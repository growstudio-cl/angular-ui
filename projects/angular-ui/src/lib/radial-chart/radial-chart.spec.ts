import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { UiRadialChart } from './radial-chart';

async function render<T>(component: Type<T>, inputs: Record<string, unknown>) {
  const fixture = TestBed.createComponent(component);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();
  return { fixture, element: fixture.nativeElement as HTMLElement };
}

describe('UiRadialChart', () => {
  it('fills rings by their own maximum, puts the first one inside and draws the gauge as 240°', async () => {
    const rings = await render(UiRadialChart, {
      label: 'Actividad',
      items: [
        { label: 'Mover', value: 300, max: 600 },
        { label: 'Pararse', value: 12, max: 12 },
      ],
    });
    expect(rings.element.querySelectorAll('[data-ring]').length).toBe(2);
    expect(rings.element.querySelectorAll('[data-swatch]').length).toBe(2);
    expect(rings.element.textContent).toContain('50%');
    const [first, second] = [...rings.element.querySelectorAll('[data-ring] path:first-child')].map((path) => path.getAttribute('d')!);
    // Todos parten arriba (x = 50): el de adentro empieza más abajo, más cerca del centro.
    const startY = (path: string) => Number(path.split('A')[0].split(' ')[1]);
    expect(startY(first)).toBeGreaterThan(startY(second));

    const gauge = await render(UiRadialChart, { label: 'Salud', variant: 'gauge', items: [{ label: 'Salud', value: 0 }] });
    expect(gauge.element.querySelector('svg')!.getAttribute('viewBox')).toBe('0 0 100 78');
    expect(gauge.element.querySelector('[data-progress]')).toBeNull();
  });
});
