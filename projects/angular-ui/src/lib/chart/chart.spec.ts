import { TestBed } from '@angular/core/testing';

import { UiProgress } from '../progress/progress';
import { UiChart } from './chart';
import { UiDonutChart } from './donut-chart';
import { arcPath, curvePath, foldSeries, linePath, polar, ticksFor } from './scale';

describe('charts and progress', () => {
  it('builds clean axis ticks', () => {
    expect(ticksFor(4050000)).toEqual([0, 2000000, 4000000, 6000000]);
    expect(ticksFor(87)).toEqual([0, 25, 50, 75, 100]);
    expect(ticksFor(0)).toEqual([0, 1]);
  });

  it('smooths lines without overshooting a flat stretch', () => {
    const points = [{ x: 0, y: 50 }, { x: 10, y: 20 }, { x: 20, y: 20 }];

    expect(linePath(points, false)).toBe('M0 50L10 20L20 20');
    expect(linePath(points, true)).toContain('13.333333333333334 20 16.666666666666668 20 20 20');
  });

  it('measures angles from the top, clockwise', () => {
    expect(polar(50, 50, 10, 0)).toEqual([50, 40]);
    expect(polar(50, 50, 10, 90)).toEqual([60, 50]);
    expect(arcPath(50, 50, 40, 0, 0, 90)).toBe('M50 10A40 40 0 0 1 90 50L50 50Z');
    expect(curvePath([{ x: 0, y: 10 }, { x: 10, y: 20 }], 'step')).toBe('M0 10H5V20H10');
  });

  it('folds the fifth series and beyond into "Otros"', () => {
    const series = ['a', 'b', 'c', 'd', 'e'].map((name) => ({ name, values: [1, 2] }));

    expect(foldSeries(series, 'Otros').map((item) => item.name)).toEqual(['a', 'b', 'c', 'Otros']);
    expect(foldSeries(series, 'Otros')[3].values).toEqual([2, 4]);
  });

  it('walks the data with the keyboard and offers it as a table', async () => {
    const fixture = TestBed.createComponent(UiChart);
    fixture.componentRef.setInput('label', 'Ventas');
    fixture.componentRef.setInput('categories', ['Ene', 'Feb']);
    fixture.componentRef.setInput('series', [{ name: 'Total', values: [10, 20] }]);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector('[role="group"]')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'End' }));
    await fixture.whenStable();

    expect(element.querySelector('[role="status"]')!.textContent).toContain('Feb');
    expect([...element.querySelectorAll('tbody td')].map((cell) => cell.textContent?.trim())).toEqual(['10', '20']);
  });

  async function render(inputs: Record<string, unknown>) {
    const fixture = TestBed.createComponent(UiChart);
    const all = {
      label: 'Ventas',
      categories: ['Ene', 'Feb', 'Mar'],
      series: [{ name: 'Total', values: [10, 20, 30] }],
      ...inputs,
    };
    for (const [name, value] of Object.entries(all)) fixture.componentRef.setInput(name, value);
    await fixture.whenStable();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  const highlighted = (element: HTMLElement) =>
    [...element.querySelectorAll('[data-column]')].map((column) => !!column.querySelector('[data-highlight]'));

  it('highlights the last column, or the one being read', async () => {
    const { fixture, element } = await render({});
    const plot = element.querySelector('[role="group"]')!;

    expect(highlighted(element)).toEqual([false, false, true]);

    plot.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home' }));
    await fixture.whenStable();
    expect(highlighted(element)).toEqual([true, false, false]);

    plot.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(highlighted(element)).toEqual([false, false, true]);
  });

  it('labels the latest value until the tooltip takes over', async () => {
    const { fixture, element } = await render({});

    expect(element.querySelector('[data-badge]')!.textContent?.trim()).toBe('30');

    element.querySelector('[role="group"]')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home' }));
    await fixture.whenStable();
    expect(element.querySelector('[data-badge]')).toBeNull();
  });

  it('puts series side by side and adds them up when stacked', async () => {
    const series = [
      { name: 'Tienda', values: [10, 20, 30] },
      { name: 'Marketplace', values: [5, 5, 5] },
    ];
    const { fixture, element } = await render({ series });
    const slots = () => element.querySelector('[data-column]')!.children;

    expect(slots()).toHaveLength(2);
    expect(element.querySelector('[data-badge]')).toBeNull();

    fixture.componentRef.setInput('stacked', true);
    await fixture.whenStable();
    expect(slots()).toHaveLength(1);
    expect(element.querySelector('[data-badge]')!.textContent?.trim()).toBe('35');

  });

  it('lets the tallest bar fill the chart when there is no axis to round up to', async () => {
    const { fixture, element } = await render({ series: [{ name: 'Total', values: [10, 20, 41] }] });
    const tallest = () => element.querySelectorAll<HTMLElement>('[data-bar]')[2].style.height;

    expect(tallest()).toBe('100%');

    fixture.componentRef.setInput('yAxis', true);
    await fixture.whenStable();
    expect(tallest()).not.toBe('100%');
  });

  it('draws gridlines on bars only when there is a value axis', async () => {
    const { fixture, element } = await render({});

    expect(element.querySelectorAll('[data-grid]')).toHaveLength(0);

    fixture.componentRef.setInput('yAxis', true);
    await fixture.whenStable();
    expect(element.querySelectorAll('[data-grid]').length).toBeGreaterThan(0);
  });

  it('marks where each line ends, unless every point already has a dot', async () => {
    const { fixture, element } = await render({ type: 'line' });

    expect(element.querySelectorAll('[data-end]')).toHaveLength(1);

    fixture.componentRef.setInput('dots', true);
    await fixture.whenStable();
    expect(element.querySelectorAll('[data-end]')).toHaveLength(0);
  });

  it('thickens the donut slice being read and draws its share as a bar', async () => {
    const fixture = TestBed.createComponent(UiDonutChart);
    fixture.componentRef.setInput('label', 'Visitas');
    fixture.componentRef.setInput('items', [
      { label: 'Búsqueda', value: 75 },
      { label: 'Directo', value: 25 },
    ]);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const widths = () => [...element.querySelectorAll('circle[stroke-linecap]')].map((item) => item.getAttribute('stroke-width'));

    expect([...element.querySelectorAll<HTMLElement>('[data-share]')].map((bar) => bar.style.width)).toEqual(['75%', '25%']);
    expect(widths()).toEqual(['9', '9']);

    element.querySelector('li')!.dispatchEvent(new Event('pointerenter'));
    await fixture.whenStable();
    expect(widths()).toEqual(['12', '9']);
  });

  it('shows each share of the donut and its total', async () => {
    const fixture = TestBed.createComponent(UiDonutChart);
    fixture.componentRef.setInput('label', 'Visitas');
    fixture.componentRef.setInput('items', [
      { label: 'Búsqueda', value: 75 },
      { label: 'Directo', value: 25 },
    ]);
    await fixture.whenStable();
    const text = (fixture.nativeElement as HTMLElement).textContent!;

    expect(text).toContain('100');
    expect(text).toContain('75%');
    expect(text).toContain('25%');
  });

  it('keeps the progress between 0 and 100', async () => {
    const fixture = TestBed.createComponent(UiProgress);
    fixture.componentRef.setInput('label', 'Carga');
    fixture.componentRef.setInput('value', 250);
    await fixture.whenStable();

    const bar = (fixture.nativeElement as HTMLElement).querySelector('[role="progressbar"]')!;
    expect(bar.getAttribute('aria-valuenow')).toBe('100');
  });
});
