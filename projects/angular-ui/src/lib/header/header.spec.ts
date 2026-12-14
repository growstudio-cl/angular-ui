import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { UiHeader } from './header';

describe('UiHeader', () => {
  it('offers the links in the bar and in the mobile menu, and reports the sidebar button', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(UiHeader);
    fixture.componentRef.setInput('links', [{ label: 'Productos', link: '/productos' }]);
    fixture.componentRef.setInput('menuButton', true);
    let toggles = 0;
    fixture.componentInstance.menu.subscribe(() => toggles++);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('[aria-label="Abrir menú lateral"]')!.click();
    element.querySelector<HTMLButtonElement>('[aria-label="Abrir navegación"]')!.click();
    await fixture.whenStable();

    expect(toggles).toBe(1);
    expect(element.querySelector('nav a')!.getAttribute('href')).toBe('/productos');
    expect(element.querySelector('[role="menuitem"]')!.textContent?.trim()).toBe('Productos');
  });
});
