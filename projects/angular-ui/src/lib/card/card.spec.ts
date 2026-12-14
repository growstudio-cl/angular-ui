import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { UiCard } from './card';

@Component({
  imports: [UiCard],
  template: `
    <ui-card title="Plan" description="Mensual" [heading]="heading()">
      <button card-action>Cambiar</button>
      <p>Contenido</p>
      <button card-footer>Guardar</button>
    </ui-card>
  `,
})
class Host {
  readonly heading = signal<'h1' | 'h2'>('h2');
}

describe('UiCard', () => {
  it('places each part and never leaves a native tooltip', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const card = (fixture.nativeElement as HTMLElement).querySelector('ui-card')!;

    expect(card.hasAttribute('title')).toBe(false);
    expect(card.querySelector('h2')!.textContent).toContain('Plan');
    expect(card.lastElementChild!.textContent?.trim()).toBe('Guardar');
    expect(card.textContent).toContain('Cambiar');

    fixture.componentInstance.heading.set('h1');
    await fixture.whenStable();
    expect(card.querySelector('h1')).not.toBeNull();
  });
});
