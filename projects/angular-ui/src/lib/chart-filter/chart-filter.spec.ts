import { TestBed } from '@angular/core/testing';

import { UiChartFilter } from './chart-filter';

describe('UiChartFilter', () => {
  it('selects with a click or the arrows, like a radio group', async () => {
    const fixture = TestBed.createComponent(UiChartFilter);
    fixture.componentRef.setInput('options', ['1S', { value: '1M', label: '1 mes' }, '1A']);
    fixture.componentRef.setInput('value', '1S');
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const buttons = () => [...element.querySelectorAll('button')];

    expect(element.getAttribute('role')).toBe('radiogroup');
    expect(buttons()[1].textContent?.trim()).toBe('1 mes');

    buttons()[2].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('1A');
    expect(buttons()[2].getAttribute('aria-checked')).toBe('true');

    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('1S');
  });
});
