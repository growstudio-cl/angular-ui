import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form, FormField } from '@angular/forms/signals';

import { requiredField } from '../validations';
import { UiSelect } from './select';

@Component({
  imports: [UiSelect, FormField],
  template: `<ui-select label="Ciudad" [options]="options" [formField]="cityForm.city" />`,
})
class Host {
  readonly options = [
    { value: 'santiago', label: 'Santiago' },
    { value: 'lima', label: 'Lima', disabled: true },
    { value: 'quito', label: 'Quito' },
    { value: 'bogota', label: 'Bogotá' },
  ];
  readonly model = signal({ city: '' });
  readonly cityForm = form(this.model, (path) => requiredField(path.city, 'Elige una ciudad.'));
}

describe('UiSelect', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const trigger = element.querySelector('button')!;
    const press = async (key: string) => {
      trigger.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      await fixture.whenStable();
    };
    const listbox = () => element.querySelector('[role="listbox"]');
    return { fixture, element, trigger, press, listbox, model: fixture.componentInstance.model };
  }

  it('selects with the keyboard and skips disabled options', async () => {
    const { press, listbox, model, trigger } = await setup();

    await press('ArrowDown');
    await press('ArrowDown');
    await press('Enter');

    expect(model().city).toBe('quito');
    expect(listbox()).toBeNull();
    expect(trigger.textContent).toContain('Quito');
  });

  it('selects by clicking an option and ignores disabled ones', async () => {
    const { fixture, element, trigger, listbox, model } = await setup();
    trigger.click();
    await fixture.whenStable();
    const options = () => element.querySelectorAll<HTMLElement>('[role="option"]');

    options()[1].click();
    await fixture.whenStable();
    expect(model().city).toBe('');

    options()[2].click();
    await fixture.whenStable();
    expect(model().city).toBe('quito');
    expect(listbox()).toBeNull();
  });

  it('finds an option by typing, ignoring accents', async () => {
    const { press, model } = await setup();

    for (const key of 'bogota') await press(key);

    expect(model().city).toBe('bogota');
  });

  it('closes with Escape without changing the value', async () => {
    const { press, listbox, model } = await setup();

    await press('ArrowDown');
    await press('Escape');

    expect(listbox()).toBeNull();
    expect(model().city).toBe('');
  });

  it('closes on an outside click and then shows the validation message', async () => {
    const { fixture, element, trigger, listbox } = await setup();
    trigger.click();
    await fixture.whenStable();

    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await fixture.whenStable();

    expect(listbox()).toBeNull();
    expect(element.textContent).toContain('Elige una ciudad.');
    expect(trigger.getAttribute('aria-invalid')).toBe('true');
  });
});
