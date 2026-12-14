import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form, FormField } from '@angular/forms/signals';

import { acceptedField, selectionField } from '../validations';
import { UiCheckbox } from '../checkbox/checkbox';
import { UiMultiSelect } from './multi-select';

@Component({
  imports: [UiMultiSelect, UiCheckbox, FormField],
  template: `
    <ui-multi-select label="Días" [searchable]="true" [options]="options" [formField]="demoForm.days" />
    <ui-checkbox label="Acepto" [formField]="demoForm.terms" />
  `,
})
class Host {
  readonly options = [
    { value: 'mon', label: 'Lunes' },
    { value: 'wed', label: 'Miércoles' },
    { value: 'fri', label: 'Viernes' },
  ];
  readonly model = signal<{ days: string[]; terms: boolean }>({ days: [], terms: false });
  readonly demoForm = form(this.model, (path) => {
    selectionField(path.days);
    acceptedField(path.terms);
  });
}

describe('UiMultiSelect and UiCheckbox', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const trigger = element.querySelector('button')!;
    const options = () => [...element.querySelectorAll<HTMLElement>('[role="option"]')];
    const settle = () => fixture.whenStable();
    return { fixture, element, trigger, options, settle, model: fixture.componentInstance.model, host: fixture.componentInstance };
  }

  it('toggles several options and stays open', async () => {
    const { trigger, options, settle, model } = await setup();
    trigger.click();
    await settle();

    options()[0].click();
    options()[2].click();
    await settle();
    expect(model().days).toEqual(['mon', 'fri']);
    expect(trigger.textContent).toContain('Lunes, Viernes');

    options()[0].click();
    await settle();
    expect(model().days).toEqual(['fri']);
    expect(options().length).toBe(3);
  });

  it('filters by the search text ignoring accents and selects with Enter', async () => {
    const { element, trigger, options, settle, model } = await setup();
    trigger.click();
    await settle();
    const search = element.querySelector<HTMLInputElement>('input[type="text"]')!;

    search.value = 'mierco';
    search.dispatchEvent(new Event('input'));
    await settle();
    expect(options().map((option) => option.textContent?.trim())).toEqual(['Miércoles']);

    search.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await settle();
    expect(model().days).toEqual(['wed']);
  });

  it('validates an empty selection and an unchecked box', async () => {
    const { element, settle, host, model } = await setup();
    expect(host.demoForm().invalid()).toBe(true);

    element.querySelector<HTMLInputElement>('input[type="checkbox"]')!.click();
    model.update((current) => ({ ...current, days: ['mon'] }));
    await settle();

    expect(model().terms).toBe(true);
    expect(host.demoForm().valid()).toBe(true);
  });
});
