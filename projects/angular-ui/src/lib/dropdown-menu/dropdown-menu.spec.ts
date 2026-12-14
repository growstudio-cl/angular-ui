import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { UI_DROPDOWN_MENU } from './dropdown-menu';

@Component({
  imports: [UI_DROPDOWN_MENU],
  template: `
    <ui-dropdown-menu>
      <button menu-trigger type="button">Menú</button>
      <ng-template uiMenuContent>
        <button uiMenuItem (click)="picked.set('perfil')">Perfil</button>
        <button uiMenuItem disabled>Equipo</button>
        <button uiMenuItem (click)="picked.set('salir')">Salir</button>
        <button uiMenuCheckbox [(checked)]="visible">Barra</button>
      </ng-template>
    </ui-dropdown-menu>
  `,
})
class Host {
  readonly picked = signal('');
  readonly visible = signal(false);
}

describe('UiDropdownMenu', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const trigger = element.querySelector<HTMLButtonElement>('[menu-trigger]')!;
    const menu = () => element.querySelector('[role="menu"]');
    const press = async (key: string) => {
      (document.activeElement ?? trigger).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      await fixture.whenStable();
    };
    const openWithKeyboard = async () => {
      trigger.focus();
      await press('ArrowDown');
      await fixture.whenStable();
    };
    const focused = () => document.activeElement?.textContent?.trim();
    return { fixture, element, trigger, menu, press, openWithKeyboard, focused, host: fixture.componentInstance };
  }

  afterEach(() => (document.body.innerHTML = ''));

  it('moves with the arrows, skipping disabled items', async () => {
    const { openWithKeyboard, press, focused, trigger, menu } = await setup();
    expect(menu()).toBeNull();

    await openWithKeyboard();
    expect(focused()).toBe('Perfil');
    expect(trigger.getAttribute('aria-expanded')).toBe('true');

    await press('ArrowDown');
    expect(focused()).toBe('Salir');
  });

  it('runs the item and closes, returning focus to the trigger', async () => {
    const { fixture, element, openWithKeyboard, menu, trigger, host } = await setup();
    await openWithKeyboard();

    element.querySelector<HTMLButtonElement>('[role="menuitem"]')!.click();
    await fixture.whenStable();

    expect(host.picked()).toBe('perfil');
    expect(menu()).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('keeps the menu open when a checkbox item is toggled, and closes with Escape', async () => {
    const { fixture, element, openWithKeyboard, press, menu, host } = await setup();
    await openWithKeyboard();

    element.querySelector<HTMLButtonElement>('[role="menuitemcheckbox"]')!.click();
    await fixture.whenStable();
    expect(host.visible()).toBe(true);
    expect(menu()).not.toBeNull();

    await press('Escape');
    expect(menu()).toBeNull();
  });
});
