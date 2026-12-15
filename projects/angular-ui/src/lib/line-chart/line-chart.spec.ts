import { TestBed } from '@angular/core/testing';

import { UiLineChart } from './line-chart';

async function render(inputs: Record<string, unknown>) {
  const fixture = TestBed.createComponent(UiLineChart);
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

describe('UiLineChart', () => {
  it('draws one line per series and dashes the ones that ask for it', async () => {
    const { element } = await render({});
    const lines = [...element.querySelectorAll('[data-line]')];

    expect(lines.length).toBe(2);
    expect(lines[0].getAttribute('stroke-dasharray')).toBeNull();
    expect(lines[1].getAttribute('stroke-dasharray')).toBe('5 5');
    expect(element.querySelector('[data-bar]')).toBeNull();
    expect(element.querySelector('[data-area]')).toBeNull();
  });

  it('shows dots on every point, or only on the active category', async () => {
    const withDots = await render({ dots: true });
    expect(withDots.element.querySelectorAll('[data-dot]').length).toBe(6);

    const { fixture, element } = await render({});
    expect(element.querySelectorAll('[data-dot]').length).toBe(0);
    element.querySelector('[role="group"]')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home' }));
    await fixture.whenStable();
    expect(element.querySelectorAll('[data-dot]').length).toBe(2);
  });

  it('draws steps', async () => {
    const { element } = await render({ curve: 'step' });

    expect(element.querySelector('[data-line]')!.getAttribute('d')).toMatch(/^M[\d.]+ [\d.]+H[\d.]+V/);
  });

  it('draws the line again when the data changes', async () => {
    const { fixture, element } = await render({});
    const before = element.querySelector('[data-line]')!.closest('svg');

    fixture.componentRef.setInput('series', [{ name: 'Esta semana', values: [5, 5, 5] }]);
    await fixture.whenStable();

    expect(element.querySelector('[data-line]')!.closest('svg')).not.toBe(before);
    expect(element.querySelector('[data-line]')!.closest('svg')!.getAttribute('class')).toContain('animate-chart-reveal');
  });
});
