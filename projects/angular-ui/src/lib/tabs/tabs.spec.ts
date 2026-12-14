import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { UiTab, UiTabs } from './tabs';

@Component({
  imports: [UiTabs, UiTab],
  template: `
    <ui-tabs>
      <ng-template uiTab="a" label="Uno"><p>contenido uno</p></ng-template>
      <ng-template uiTab="b" label="Dos" [disabled]="true"><p>contenido dos</p></ng-template>
      <ng-template uiTab="c" label="Tres"><p>contenido tres</p></ng-template>
    </ui-tabs>
  `,
})
class Host {}

describe('UiTabs', () => {
  it('renders only the active panel and skips disabled tabs with the arrows', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const panel = () => element.querySelector('[role="tabpanel"]')!.textContent?.trim();
    expect(panel()).toBe('contenido uno');

    element.querySelector('[role="tablist"]')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await fixture.whenStable();

    expect(panel()).toBe('contenido tres');
  });
});
