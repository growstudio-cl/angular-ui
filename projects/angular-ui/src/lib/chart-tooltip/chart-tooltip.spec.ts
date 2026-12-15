import { TestBed } from '@angular/core/testing';

import { UiChartTooltip } from './chart-tooltip';

describe('UiChartTooltip', () => {
  it('shows a header, an indicator per item and projected content', async () => {
    const fixture = TestBed.createComponent(UiChartTooltip);
    fixture.componentRef.setInput('title', 'Agosto');
    fixture.componentRef.setInput('indicator', 'line');
    fixture.componentRef.setInput('items', [
      { label: 'Online', value: '18.300', color: 'red' },
      { label: 'Tienda', value: '11.300' },
    ]);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('p')!.textContent).toContain('Agosto');
    expect(element.querySelectorAll('[data-indicator]').length).toBe(1);
    expect(element.querySelector('[data-indicator]')!.className).toContain('h-3');

    fixture.componentRef.setInput('hideHeader', true);
    await fixture.whenStable();
    expect(element.querySelector('p')).toBeNull();
  });
});
