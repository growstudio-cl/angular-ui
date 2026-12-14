import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { UiDialog, UiDialogContent } from './dialog';

@Component({
  selector: 'app-probe',
  template: 'contenido',
})
class Probe {
  static created = 0;
  constructor() {
    Probe.created++;
  }
}

@Component({
  imports: [UiDialog, UiDialogContent, Probe],
  template: `
    <ui-dialog [(open)]="open" [alert]="alert()" title="Título">
      <ng-template uiDialogContent><app-probe /></ng-template>
    </ui-dialog>
  `,
})
class Host {
  readonly open = signal(false);
  readonly alert = signal(false);
}

@Component({
  imports: [UiDialog],
  template: `
    <ui-dialog [open]="true" title="Lista">
      @for (item of items; track item) {
        <p class="item">{{ item }}</p>
      }
    </ui-dialog>
  `,
})
class ListHost {
  readonly items = ['uno', 'dos', 'tres'];
}

describe('UiDialog', () => {
  beforeEach(() => (Probe.created = 0));

  async function setup() {
    const fixture = TestBed.createComponent(Host);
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
    const clickBackdrop = async () => {
      dialog.dispatchEvent(new Event('pointerdown', { bubbles: true }));
      dialog.click();
      await settle();
    };
    return { element, dialog, host, settle, openIt, clickBackdrop };
  }

  it('renders control flow content once, not as a lazy template', async () => {
    const fixture = TestBed.createComponent(ListHost);
    await fixture.whenStable();
    await fixture.whenStable();

    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('.item');
    expect([...items].map((item) => item.textContent?.trim())).toEqual(['uno', 'dos', 'tres']);
  });

  it('creates its lazy content only while it is open', async () => {
    const { dialog, host, settle, openIt } = await setup();
    expect(Probe.created).toBe(0);

    await openIt();
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(Probe.created).toBe(1);

    host.open.set(false);
    await settle();
    await vi.waitFor(() => expect(dialog.querySelector('app-probe')).toBeNull());
  });

  it('closes with Escape, the close button and the backdrop', async () => {
    const { element, dialog, host, settle, openIt, clickBackdrop } = await setup();

    await openIt();
    dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
    await settle();
    expect(host.open()).toBe(false);

    await openIt();
    element.querySelector<HTMLButtonElement>('[aria-label="Cerrar"]')!.click();
    await settle();
    expect(host.open()).toBe(false);

    await openIt();
    await clickBackdrop();
    expect(host.open()).toBe(false);
  });

  it('as an alert it ignores the backdrop and has no close button', async () => {
    const { element, host, openIt, clickBackdrop, dialog } = await setup();
    host.alert.set(true);

    await openIt();
    await clickBackdrop();

    expect(host.open()).toBe(true);
    expect(element.querySelector('[aria-label="Cerrar"]')).toBeNull();
    expect(dialog.getAttribute('role')).toBe('alertdialog');
  });
});
