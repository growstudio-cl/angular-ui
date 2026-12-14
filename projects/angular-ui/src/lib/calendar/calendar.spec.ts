import { TestBed } from '@angular/core/testing';

import { UiCalendar } from './calendar';
import { addDays, addMonths, formatShort, fromIso, toIso } from './dates';

describe('UiCalendar', () => {
  async function setup(inputs: Record<string, string>) {
    const fixture = TestBed.createComponent(UiCalendar);
    for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const day = (iso: string) => element.querySelector<HTMLButtonElement>(`[data-date="${iso}"]`)!;
    const focused = () => element.querySelector('[data-day][tabindex="0"]')!.getAttribute('data-date');
    const press = async (key: string) => {
      day(focused()!).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      await fixture.whenStable();
    };
    let picked = '';
    fixture.componentInstance.picked.subscribe((iso) => (picked = iso));
    return { fixture, element, day, focused, press, picked: () => picked };
  }

  it('shows six weeks starting on Monday', async () => {
    const { element } = await setup({ selected: '2026-03-10' });
    const days = element.querySelectorAll('[data-day]');

    expect(days.length).toBe(42);
    expect(days[0].getAttribute('data-date')).toBe('2026-02-23');
  });

  it('moves with the keyboard across weeks and months', async () => {
    const { focused, press } = await setup({ selected: '2026-03-31' });

    await press('ArrowRight');
    expect(focused()).toBe('2026-04-01');
    await press('PageUp');
    expect(focused()).toBe('2026-03-01');
    await press('ArrowDown');
    expect(focused()).toBe('2026-03-08');
    await press('Home');
    expect(focused()).toBe('2026-03-02');
  });

  it('does not pick disabled days and highlights a range', async () => {
    const { day, picked } = await setup({ selected: '2026-03-10', rangeEnd: '2026-03-13', minDate: '2026-03-05' });

    day('2026-03-02').click();
    expect(picked()).toBe('');
    day('2026-03-20').click();
    expect(picked()).toBe('2026-03-20');
    expect(day('2026-03-11').className).toContain('bg-surface-strong');
    expect(day('2026-03-13').getAttribute('aria-pressed')).toBe('true');
  });

  it('keeps dates in local time', () => {
    expect(toIso(fromIso('2026-01-01'))).toBe('2026-01-01');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addMonths('2028-01-31', 1)).toBe('2028-02-29');
    expect(formatShort('', 'es-CL')).toBe('');
  });
});
