import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { UiBreadcrumb } from './breadcrumb';

const items = [
  { label: 'Inicio', link: '/' },
  { label: 'Tiendas', link: '/tiendas' },
  { label: 'Productos', link: '/productos' },
  { label: 'Editar' },
];

describe('UiBreadcrumb', () => {
  async function setup(maxItems: number) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(UiBreadcrumb);
    fixture.componentRef.setInput('items', items);
    fixture.componentRef.setInput('maxItems', maxItems);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const links = () => [...element.querySelectorAll('li > a')].map((link) => link.textContent?.trim());
    return { fixture, element, links };
  }

  it('links every level except the current page', async () => {
    const { element, links } = await setup(0);

    expect(links()).toEqual(['Inicio', 'Tiendas', 'Productos']);
    expect(element.querySelector('[aria-current="page"]')!.textContent?.trim()).toBe('Editar');
  });

  it('groups the middle levels in a menu when there are too many', async () => {
    const { fixture, element, links } = await setup(3);
    expect(links()).toEqual(['Inicio', 'Productos']);

    element.querySelector('button')!.click();
    await fixture.whenStable();

    const hidden = [...element.querySelectorAll('[role="menuitem"]')].map((item) => item.textContent?.trim());
    expect(hidden).toEqual(['Tiendas']);
  });
});
