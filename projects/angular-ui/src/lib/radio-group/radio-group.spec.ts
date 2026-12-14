import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form, FormField } from '@angular/forms/signals';

import { acceptedField, requiredField } from '../validations';
import { UiSwitch } from '../switch/switch';
import { UiRadioGroup } from './radio-group';

@Component({
  imports: [UiRadioGroup, UiSwitch, FormField],
  template: `
    <ui-radio-group label="Envío" [options]="options" [formField]="demoForm.shipping" />
    <ui-switch label="Acepto" [formField]="demoForm.terms" />
  `,
})
class Host {
  readonly options = [
    { value: 'standard', label: 'Normal' },
    { value: 'express', label: 'Rápido', disabled: true },
    { value: 'pickup', label: 'Retiro' },
  ];
  readonly model = signal({ shipping: '', terms: false });
  readonly demoForm = form(this.model, (path) => {
    requiredField(path.shipping, 'Elige un envío.');
    acceptedField(path.terms);
  });
}

describe('UiRadioGroup and UiSwitch', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const radios = [...element.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
    const toggle = element.querySelector<HTMLInputElement>('[role="switch"]')!;
    const settle = () => fixture.whenStable();
    return { element, radios, toggle, settle, host: fixture.componentInstance, model: fixture.componentInstance.model };
  }

  it('selects one option and ignores the disabled one', async () => {
    const { radios, settle, model } = await setup();

    radios[1].click();
    await settle();
    expect(model().shipping).toBe('');

    radios[2].click();
    await settle();
    expect(model().shipping).toBe('pickup');
    expect(new Set(radios.map((radio) => radio.name)).size).toBe(1);
  });

  it('toggles the switch and makes the form valid', async () => {
    const { radios, toggle, settle, host, model } = await setup();

    radios[0].click();
    toggle.click();
    await settle();

    expect(model()).toEqual({ shipping: 'standard', terms: true });
    expect(host.demoForm().valid()).toBe(true);
  });

  it('shows the message once focus leaves the group', async () => {
    const { element, radios, settle } = await setup();

    radios[0].dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    await settle();

    expect(element.textContent).toContain('Elige un envío.');
  });
});
