import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { UiRadarChart } from './radar-chart';

async function render<T>(component: Type<T>, inputs: Record<string, unknown>) {
  const fixture = TestBed.createComponent(component);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();
  return { fixture, element: fixture.nativeElement as HTMLElement };
}

describe('UiRadarChart', () => {
  it('draws a radar shape per series and walks its axes', async () => {
    const { fixture, element } = await render(UiRadarChart, {
      label: 'Notas',
      categories: ['Precio', 'Diseño', 'Soporte'],
      series: [
        { name: 'Nosotros', values: [80, 60, 90] },
        { name: 'Competencia', values: [50, 70, 40] },
      ],
    });

    expect(element.querySelectorAll('[data-shape]').length).toBe(2);
    expect(element.querySelectorAll('[data-grid]').length).toBe(4);

    element.querySelector('[role="group"]')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    element.querySelector('[role="group"]')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await fixture.whenStable();

    expect(element.querySelector('[role="status"]')!.textContent).toContain('Diseño');
    expect(element.querySelectorAll('[data-dot]').length).toBe(2);
  });
});
