import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { UiAccordion, UiAccordionItem } from './accordion';

@Component({
  imports: [UiAccordion, UiAccordionItem],
  template: `
    <ui-accordion [(value)]="open" [multiple]="multiple()">
      <ng-template uiAccordionItem="envio" label="Envíos"><p class="body">Despachamos en 48 horas.</p></ng-template>
      <ng-template uiAccordionItem="pago" label="Pagos"><p class="body">Tarjeta o transferencia.</p></ng-template>
      <ng-template uiAccordionItem="caja" label="Caja" [disabled]="true"><p class="body">Caja</p></ng-template>
      <ng-template uiAccordionItem="cambios" label="Cambios"><p class="body">Treinta días.</p></ng-template>
    </ui-accordion>
  `,
})
class Host {
  readonly open = signal<readonly string[]>([]);
  readonly multiple = signal(false);
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  const element = fixture.nativeElement as HTMLElement;
  const triggers = () => [...element.querySelectorAll<HTMLButtonElement>('button')];
  const bodies = () => [...element.querySelectorAll('.body')].map((item) => item.textContent);
  const click = async (index: number) => {
    triggers()[index].click();
    await fixture.whenStable();
  };
  return { fixture, element, triggers, bodies, click, host: fixture.componentInstance };
}

describe('UiAccordion', () => {
  it('creates content only when opened and ties it to its button', async () => {
    const { element, triggers, bodies, click, host } = await setup();
    expect(bodies()).toEqual([]);
    expect(triggers()[0].getAttribute('aria-expanded')).toBe('false');

    await click(0);

    expect(host.open()).toEqual(['envio']);
    expect(bodies()).toEqual(['Despachamos en 48 horas.']);
    const region = element.querySelector('[role="region"]')!;
    expect(triggers()[0].getAttribute('aria-controls')).toBe(region.id);
    expect(region.getAttribute('aria-labelledby')).toBe(triggers()[0].id);
  });

  it('keeps one section open, or several when asked, and closes on a second click', async () => {
    const { fixture, click, host } = await setup();

    await click(0);
    await click(1);
    expect(host.open()).toEqual(['pago']);

    await click(1);
    expect(host.open()).toEqual([]);

    host.multiple.set(true);
    await fixture.whenStable();
    await click(0);
    await click(1);
    expect(host.open()).toEqual(['envio', 'pago']);
  });

  it('keeps a closed section mounted but out of reach, so it can animate shut', async () => {
    const { element, bodies, click } = await setup();
    const panel = () => element.querySelector('[data-panel]')!;

    expect(panel().classList).toContain('grid-rows-[0fr]');

    await click(0);
    expect(panel().classList).toContain('grid-rows-[1fr]');
    expect(panel().hasAttribute('inert')).toBe(false);

    await click(0);
    expect(panel().classList).toContain('grid-rows-[0fr]');
    expect(panel().classList).toContain('invisible');
    expect(panel().hasAttribute('inert')).toBe(true);
    expect(bodies()).toEqual(['Despachamos en 48 horas.']);
  });

  it('does not open a disabled section', async () => {
    const { triggers, click, host } = await setup();

    expect(triggers()[2].disabled).toBe(true);
    await click(2);
    expect(host.open()).toEqual([]);
  });

  it('moves between headers with the arrows, skipping disabled ones', async () => {
    const { element, triggers } = await setup();
    document.body.appendChild(element);
    const press = (key: string) =>
      (document.activeElement as HTMLElement).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));

    triggers()[1].focus();
    press('ArrowDown');
    expect(document.activeElement).toBe(triggers()[3]);
    press('ArrowDown');
    expect(document.activeElement).toBe(triggers()[0]);
    press('End');
    expect(document.activeElement).toBe(triggers()[3]);

    element.remove();
  });
});
