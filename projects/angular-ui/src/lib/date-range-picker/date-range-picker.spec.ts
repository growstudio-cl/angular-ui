import { TestBed } from '@angular/core/testing';

import { UiDateRangePicker } from './date-range-picker';

describe('UiDateRangePicker', () => {
  it('describes an empty, open and complete range', async () => {
    const fixture = TestBed.createComponent(UiDateRangePicker);
    fixture.componentRef.setInput('label', 'Período');
    await fixture.whenStable();
    const trigger = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    const show = async (from: string, to: string) => {
      fixture.componentRef.setInput('value', { from, to });
      await fixture.whenStable();
      return trigger.textContent!.trim();
    };

    expect(trigger.textContent).toContain('Elige una fecha');
    expect(await show('2026-03-10', '')).toContain('…');
    expect(await show('2026-03-10', '2026-03-12')).toContain('–');
  });
});
