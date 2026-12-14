import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { UiSheet, UiSheetContent, UiSheetSide } from './sheet';

@Component({
  imports: [UiSheet, UiSheetContent],
  template: `
    <ui-sheet [(open)]="open" [side]="side()" title="Filtros" description="Ajusta la lista">
      <ng-template uiSheetContent><p class="body">contenido</p></ng-template>
      <button sheet-footer>Aplicar</button>
    </ui-sheet>
  `,
})
class Host {
  readonly open = signal(false);
  readonly side = signal<UiSheetSide>('right');
}

async function setup(side: UiSheetSide = 'right') {
  const fixture = TestBed.createComponent(Host);
  fixture.componentInstance.side.set(side);
  await fixture.whenStable();
  const element = fixture.nativeElement as HTMLElement;
  const dialog = element.querySelector('dialog')!;
  const host = fixture.componentInstance;
  const settle = async () => {
    await fixture.whenStable();
    await fixture.whenStable();
  };
  const openIt = async () => {
    host.open.set(true);
    await settle();
  };
  const drag = async (distance: number) => {
    const zone = element.querySelector('[data-drag]')!;
    zone.dispatchEvent(new MouseEvent('pointerdown', { clientY: 100, bubbles: true }));
    zone.dispatchEvent(new MouseEvent('pointermove', { clientY: 100 + distance, bubbles: true }));
    zone.dispatchEvent(new MouseEvent('pointerup', { clientY: 100 + distance, bubbles: true }));
    await settle();
  };
  return { element, dialog, host, settle, openIt, drag };
}

describe('UiSheet', () => {
  it('creates its content only while it is open and names itself', async () => {
    const { element, dialog, host, settle, openIt } = await setup();
    expect(element.querySelector('.body')).toBeNull();

    await openIt();
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(element.querySelector('.body')).not.toBeNull();
    expect(element.querySelector(`#${dialog.getAttribute('aria-labelledby')}`)!.textContent).toBe('Filtros');
    expect(element.querySelector('ui-sheet')!.hasAttribute('title')).toBe(false);

    host.open.set(false);
    await settle();
    await vi.waitFor(() => expect(element.querySelector('.body')).toBeNull());
  });

  it('closes with Escape, the close button and the backdrop', async () => {
    const { element, dialog, host, settle, openIt } = await setup();

    await openIt();
    dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
    await settle();
    expect(host.open()).toBe(false);

    await openIt();
    element.querySelector<HTMLButtonElement>('[aria-label="Cerrar"]')!.click();
    await settle();
    expect(host.open()).toBe(false);

    await openIt();
    dialog.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    dialog.click();
    await settle();
    expect(host.open()).toBe(false);
  });

  it('sticks to the chosen side and only the bottom one can be dragged', async () => {
    const { element, dialog, openIt, drag, host } = await setup('left');

    await openIt();
    expect(dialog.dataset['side']).toBe('left');
    expect(dialog.classList).toContain('mr-auto');
    expect(element.querySelector('[data-handle]')).toBeNull();

    await drag(300);
    expect(host.open()).toBe(true);
  });

  it('puts the drawer buttons on the left and the side panel ones on the right', async () => {
    const { element, openIt, settle, host } = await setup('bottom');
    const footer = () => element.querySelector('[data-footer]')!.classList;

    await openIt();
    expect(footer()).not.toContain('sm:justify-end');

    host.side.set('right');
    await settle();
    expect(footer()).toContain('sm:justify-end');
  });

  it('still drags when the pointer cannot be captured', async () => {
    const { element, openIt, drag, host } = await setup('bottom');
    await openIt();
    const zone = element.querySelector<HTMLElement>('[data-drag]')!;
    zone.setPointerCapture = () => {
      throw new DOMException('No active pointer', 'NotFoundError');
    };

    await drag(160);
    expect(host.open()).toBe(false);
  });

  it('closes the drawer on a long drag and bounces back on a short one', async () => {
    const { element, dialog, openIt, drag, host } = await setup('bottom');

    await openIt();
    expect(element.querySelector('[data-handle]')).not.toBeNull();

    await drag(40);
    expect(host.open()).toBe(true);
    expect(dialog.style.translate).toBeFalsy();

    await drag(160);
    expect(host.open()).toBe(false);
  });
});
