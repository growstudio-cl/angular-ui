import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { disabled, form, FormField } from '@angular/forms/signals';

import { codeField } from '../validations';
import { UiOtpInput, UiOtpMode } from './otp-input';

@Component({
  imports: [UiOtpInput, FormField],
  template: `
    <ui-otp-input
      label="Código"
      [groupSize]="3"
      [mode]="mode()"
      [formField]="demoForm.code"
      (completed)="completed.push($event)"
    />
  `,
})
class Host {
  readonly mode = signal<UiOtpMode>('numeric');
  readonly locked = signal(false);
  readonly completed: string[] = [];
  readonly model = signal({ code: '' });
  readonly demoForm = form(this.model, (path) => {
    codeField(path.code);
    disabled(path.code, () => this.locked());
  });
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  const element = fixture.nativeElement as HTMLElement;
  const field = element.querySelector('input')!;
  const chars = () => [...element.querySelectorAll('[data-slot]')].map((slot) => slot.textContent!.trim());
  const type = async (value: string) => {
    field.value = value;
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  };
  return { fixture, element, field, chars, type, host: fixture.componentInstance };
}

describe('UiOtpInput', () => {
  it('is a single labelled field that accepts the code from the phone', async () => {
    const { element, field } = await setup();

    expect(element.querySelectorAll('input')).toHaveLength(1);
    expect(element.querySelector('label')!.getAttribute('for')).toBe(field.id);
    expect(field.getAttribute('autocomplete')).toBe('one-time-code');
    expect(field.getAttribute('inputmode')).toBe('numeric');
    expect(element.querySelectorAll('[data-slot]')).toHaveLength(6);
  });

  it('cleans a pasted code and spreads it over the slots', async () => {
    const { field, chars, type, host } = await setup();

    await type('12-3 a45678');

    expect(host.model().code).toBe('123456');
    expect(field.value).toBe('123456');
    expect(chars()).toEqual(['1', '2', '3', '4', '5', '6']);
  });

  it('announces completion only once', async () => {
    const { type, host } = await setup();

    await type('12345');
    expect(host.completed).toEqual([]);

    await type('123456');
    await type('1234567');
    expect(host.completed).toEqual(['123456']);
  });

  it('uppercases letters in alphanumeric mode', async () => {
    const { fixture, type, host } = await setup();
    host.mode.set('alphanumeric');
    await fixture.whenStable();

    await type('ab-12');

    expect(host.model().code).toBe('AB12');
  });

  it('shows the validation error after leaving an incomplete code', async () => {
    const { fixture, element, field, type } = await setup();

    await type('12');
    field.dispatchEvent(new FocusEvent('blur'));
    await fixture.whenStable();

    expect(element.textContent).toContain('El código tiene 6 caracteres.');
    expect(field.getAttribute('aria-invalid')).toBe('true');
  });

  it('marks where the next digit goes and respects disabled', async () => {
    const { fixture, element, field, type, host } = await setup();
    const slots = () => [...element.querySelectorAll('[data-slot]')];

    field.dispatchEvent(new FocusEvent('focus'));
    await type('1');
    expect(slots()[1].classList).toContain('border-line-focus');

    host.locked.set(true);
    await fixture.whenStable();
    expect(field.disabled).toBe(true);
    expect(slots()[1].classList).toContain('bg-disabled');
  });
});
