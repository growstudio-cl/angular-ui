import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { UiSidebar, UiSidebarSection } from './sidebar';

@Component({ template: '' })
class Page {}

const sections: UiSidebarSection[] = [
  {
    items: [
      { label: 'Inicio', icon: 'M0 0', link: '/' },
      { label: 'Productos', icon: 'M0 0', children: [{ label: 'Catálogo', link: '/productos' }] },
    ],
  },
];

describe('UiSidebar', () => {
  async function setup() {
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', component: Page }])] });
    const fixture = TestBed.createComponent(UiSidebar);
    fixture.componentRef.setInput('sections', sections);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const current = () => element.querySelector('[aria-current="page"]')?.textContent?.trim();
    const settle = () => fixture.whenStable();
    return { fixture, element, current, settle, sidebar: fixture.componentInstance };
  }

  it('marks the current page and opens the group that contains it', async () => {
    const { current, settle } = await setup();

    await TestBed.inject(Router).navigateByUrl('/');
    await settle();
    expect(current()).toBe('Inicio');

    await TestBed.inject(Router).navigateByUrl('/productos');
    await settle();
    expect(current()).toBe('Catálogo');
  });

  it('expands a group on click and collapses to icons', async () => {
    const { element, sidebar, settle } = await setup();
    const group = element.querySelector<HTMLButtonElement>('[aria-expanded]')!;

    group.click();
    await settle();
    expect(element.textContent).toContain('Catálogo');

    sidebar.toggle();
    await settle();
    expect(sidebar.collapsed()).toBe(true);
    expect(element.textContent).not.toContain('Catálogo');
    expect(element.querySelector('a[aria-label="Inicio"]')).not.toBeNull();
  });
});
