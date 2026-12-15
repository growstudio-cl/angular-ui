import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { UI_COMMAND } from './command';

@Component({
  imports: [UI_COMMAND],
  template: `
    <ui-command>
      <ui-command-input placeholder="Busca un comando" />
      <ui-command-list>
        <ui-command-empty>Sin resultados.</ui-command-empty>
        <ui-command-group heading="Sugerencias">
          <ui-command-item (selected)="chosen.set($event)">Calendario</ui-command-item>
          <ui-command-item [disabled]="true">Calculadora</ui-command-item>
          <ui-command-item [keywords]="['cara', 'emoji']" (selected)="chosen.set($event)">Buscar emoji</ui-command-item>
        </ui-command-group>
        <ui-command-separator />
        <ui-command-group heading="Ajustes">
          <ui-command-item value="perfil" (selected)="chosen.set($event)">Perfil <span uiCommandShortcut>⌘P</span></ui-command-item>
          <ui-command-item (selected)="chosen.set($event)">Facturación</ui-command-item>
        </ui-command-group>
      </ui-command-list>
    </ui-command>
  `,
})
class Palette {
  readonly chosen = signal('');
}

@Component({
  imports: [UI_COMMAND],
  template: `
    <ui-command-dialog [(open)]="open" shortcut="k">
      <ui-command>
        <ui-command-input />
        <ui-command-list>
          <ui-command-item>Pedidos</ui-command-item>
        </ui-command-list>
      </ui-command>
    </ui-command-dialog>
  `,
})
class DialogPalette {
  readonly open = signal(false);
}

async function setup() {
  const fixture = TestBed.createComponent(Palette);
  await fixture.whenStable();
  const element = fixture.nativeElement as HTMLElement;
  const input = element.querySelector('input')!;
  const visible = () => [...element.querySelectorAll<HTMLElement>('ui-command-item:not([hidden])')].map((item) => item.textContent?.trim());
  const type = async (text: string) => {
    input.value = text;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  };
  const press = async (key: string) => {
    input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    await fixture.whenStable();
  };
  return { fixture, element, input, visible, type, press };
}

describe('UiCommand', () => {
  it('filters items by text and keywords, ignoring case and accents', async () => {
    const { element, visible, type } = await setup();
    expect(visible().length).toBe(5);

    await type('FACTURACION');
    expect(visible()).toEqual(['Facturación']);

    await type('cara');
    expect(visible()).toEqual(['Buscar emoji']);
    expect(element.querySelector('ui-command-separator')!.hasAttribute('hidden')).toBe(true);
  });

  it('hides empty groups and shows the empty state when nothing matches', async () => {
    const { element, type } = await setup();
    const [suggestions, settings] = element.querySelectorAll('ui-command-group');
    const empty = element.querySelector('ui-command-empty')!;
    expect(empty.hasAttribute('hidden')).toBe(true);

    await type('perfil');
    expect(suggestions.hasAttribute('hidden')).toBe(true);
    expect(settings.hasAttribute('hidden')).toBe(false);

    await type('zzz');
    expect(empty.hasAttribute('hidden')).toBe(false);
  });

  it('moves through enabled items with the keyboard and chooses with Enter', async () => {
    const { fixture, element, input, press } = await setup();
    const active = () => element.querySelector('[data-active]')?.textContent?.trim();
    expect(active()).toBe('Calendario');
    expect(input.getAttribute('aria-activedescendant')).toBe(element.querySelector('[data-active]')!.id);

    await press('ArrowDown');
    expect(active()).toBe('Buscar emoji');

    await press('ArrowUp');
    await press('ArrowUp');
    expect(active()).toBe('Facturación');

    await press('Home');
    await press('Enter');
    expect(fixture.componentInstance.chosen()).toBe('Calendario');
  });

  it('chooses with a click and sends the value when it has one', async () => {
    const { fixture, element } = await setup();
    const items = element.querySelectorAll<HTMLElement>('ui-command-item');

    items[1].click();
    expect(fixture.componentInstance.chosen()).toBe('');

    items[3].click();
    expect(fixture.componentInstance.chosen()).toBe('perfil');
    expect(items[1].getAttribute('aria-disabled')).toBe('true');
  });

  it('opens the dialog with its shortcut', async () => {
    const fixture = TestBed.createComponent(DialogPalette);
    await fixture.whenStable();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(true);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(false);
  });
});
