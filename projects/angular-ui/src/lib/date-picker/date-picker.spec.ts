import { TestBed } from '@angular/core/testing';

import { addMonths } from '../calendar/dates';
import { UiDateRangePicker } from '../date-range-picker/date-range-picker';
import { UiDatePicker } from './date-picker';

describe('UiDatePicker', () => {
  async function open<T>(component: new () => T, value: unknown, inputs: Record<string, string> = {}) {
    const fixture = TestBed.createComponent(component);
    fixture.componentRef.setInput('label', 'Fecha');
    fixture.componentRef.setInput('value', value);
    for (const [name, input] of Object.entries(inputs)) fixture.componentRef.setInput(name, input);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector('button')!.click();
    await fixture.whenStable();
    const day = async (iso: string) => {
      element.querySelector<HTMLButtonElement>(`[data-date="${iso}"]`)!.click();
      await fixture.whenStable();
    };
    const calendar = () => element.querySelector('ui-calendar');
    return { fixture, element, day, calendar };
  }

  it('picks a day, closes and shows it formatted', async () => {
    const { fixture, element, day, calendar } = await open(UiDatePicker, '2026-03-10');

    await day('2026-03-18');

    expect(fixture.componentInstance.value()).toBe('2026-03-18');
    expect(calendar()).toBeNull();
    expect(element.querySelector('button')!.textContent).toContain('18');
  });

  it('ignores days outside the limits', async () => {
    const { fixture, day, calendar } = await open(UiDatePicker, '2026-03-10', { minDate: '2026-03-05' });

    await day('2026-03-02');

    expect(fixture.componentInstance.value()).toBe('2026-03-10');
    expect(calendar()).not.toBeNull();
  });

  it('builds a range in two picks, in order', async () => {
    const { fixture, day, calendar } = await open(UiDateRangePicker, { from: '2026-03-10', to: '2026-03-12' });

    await day('2026-03-20');
    expect(calendar()).not.toBeNull();

    await day('2026-03-15');
    expect(fixture.componentInstance.value()).toEqual({ from: '2026-03-15', to: '2026-03-20' });
    expect(calendar()).toBeNull();
  });

  it('keeps the day inside the month when moving months', () => {
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28');
  });
});
