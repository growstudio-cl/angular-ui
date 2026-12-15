import { TestBed } from '@angular/core/testing';

import { UiChartLegend } from './chart-legend';

describe('UiChartLegend', () => {
  it('gives each series the same round color the chart uses', async () => {
    const fixture = TestBed.createComponent(UiChartLegend);
    fixture.componentRef.setInput('items', [{ name: 'Online' }, { label: 'Tienda', color: 'red' }]);
    await fixture.whenStable();
    const swatches = [...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('[data-swatch]')];

    expect(swatches.map((swatch) => swatch.style.background)).toEqual(['var(--color-chart-1)', 'red']);
    expect(swatches[0].className).toContain('rounded-full');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Tienda');
  });
});
