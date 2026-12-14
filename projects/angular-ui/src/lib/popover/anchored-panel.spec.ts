import { ElementRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { AnchoredPanel } from './anchored-panel';

describe('AnchoredPanel', () => {
  afterEach(() => (document.body.innerHTML = ''));

  function setup(rect: Partial<DOMRect>) {
    const host = document.createElement('div');
    document.body.appendChild(host);
    host.getBoundingClientRect = () => ({ left: 100, right: 200, top: 100, bottom: 140, width: 100, ...rect }) as DOMRect;
    const dismiss = vi.fn();
    const panel = TestBed.runInInjectionContext(() => new AnchoredPanel(new ElementRef(host), () => host, dismiss));
    return { host, panel, dismiss };
  }

  const outside = () => document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));

  it('opens below with the anchor width', () => {
    const { panel } = setup({});

    panel.open(100);

    expect(panel.openUp()).toBe(false);
    expect(panel.position()).toEqual({ left: 100, width: 100, top: 144, bottom: null });
  });

  it('opens upwards when there is no room below', () => {
    const { panel } = setup({ top: window.innerHeight - 50, bottom: window.innerHeight - 10 });

    panel.open(200);

    expect(panel.openUp()).toBe(true);
    expect(panel.position().top).toBeNull();
  });

  it('can align to the right edge of the anchor', () => {
    const { panel } = setup({ left: 500, right: 600 });
    panel.align = 'end';
    panel.fixedWidth = 240;

    panel.open(100);

    expect(panel.position().left).toBe(360);
  });

  it('dismisses on outside clicks only while open', () => {
    const { host, panel, dismiss } = setup({});
    panel.open(100);

    host.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(dismiss).not.toHaveBeenCalled();
    outside();
    expect(dismiss).toHaveBeenCalledTimes(1);

    panel.close();
    outside();
    expect(dismiss).toHaveBeenCalledTimes(1);
  });
});
