import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { ToastService } from './toast.service';
import { UiToaster } from './toaster';

describe('UiToaster', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  function setup() {
    const fixture = TestBed.createComponent(UiToaster);
    const service = TestBed.inject(ToastService);
    const element = fixture.nativeElement as HTMLElement;
    const titles = () => service.toasts().map((toast) => toast.title);
    return { fixture, service, element, titles };
  }

  it('runs the action and closes the toast when its button is clicked', () => {
    const { fixture, service, element, titles } = setup();
    const run = vi.fn();
    service.info('Invitación', undefined, { actions: [{ label: 'Aceptar', run }] });
    fixture.detectChanges();

    const button = [...element.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'Aceptar');
    button?.click();
    vi.advanceTimersByTime(200);

    expect(run).toHaveBeenCalledTimes(1);
    expect(titles()).toEqual([]);
  });

  it('keeps a toast with actions until the user answers', () => {
    const { service, titles } = setup();
    service.info('Pendiente', undefined, { actions: [{ label: 'Aceptar' }] });
    ['uno', 'dos', 'tres', 'cuatro'].forEach((title) => service.success(title));

    expect(titles()).toEqual(['Pendiente', 'tres', 'cuatro']);

    vi.advanceTimersByTime(60_000);
    expect(titles()).toEqual(['Pendiente']);
  });

  it('keeps a loading toast until it is updated with the result', () => {
    const { fixture, service, element, titles } = setup();
    const id = service.loading('Creando evento...');
    fixture.detectChanges();
    expect(element.querySelector('ui-spinner')).not.toBeNull();

    vi.advanceTimersByTime(60_000);
    expect(titles()).toEqual(['Creando evento...']);

    service.update(id, 'success', 'Evento creado');
    fixture.detectChanges();
    expect(element.querySelector('ui-spinner')).toBeNull();
    expect(titles()).toEqual(['Evento creado']);

    vi.advanceTimersByTime(4200);
    expect(titles()).toEqual([]);
  });

  it('turns a loading toast into the result of the promise', async () => {
    const { service, titles } = setup();
    const messages = { loading: 'Creando', success: 'Creado', error: 'Falló' };

    await service.promise(Promise.resolve(), messages);
    await service.promise(Promise.reject(new Error()), messages).catch(() => undefined);

    expect(titles()).toEqual(['Creado', 'Falló']);
    expect(service.toasts().map((toast) => toast.tone)).toEqual(['success', 'error']);
  });

  it('queues toasts with actions beyond the limit', () => {
    const { service, titles } = setup();
    const ids = ['uno', 'dos', 'tres', 'cuatro'].map((title) => service.info(title, undefined, { actions: [{ label: 'Ver' }] }));
    expect(titles()).toEqual(['uno', 'dos', 'tres']);

    service.dismiss(ids[0]);
    vi.advanceTimersByTime(200);
    expect(titles()).toEqual(['dos', 'tres', 'cuatro']);
  });

  it('announces toasts through live regions that are always on the page', () => {
    const { fixture, service, element } = setup();
    fixture.detectChanges();
    const polite = element.querySelector('[role="status"]')!;
    const urgent = element.querySelector('[role="alert"]')!;

    service.success('Guardado', 'Tus cambios están listos.');
    fixture.detectChanges();
    expect(polite.textContent?.trim()).toBe('Guardado. Tus cambios están listos.');

    service.error('Sin conexión');
    fixture.detectChanges();
    expect(urgent.textContent?.trim()).toBe('Sin conexión');
    expect(polite.textContent?.trim()).toBe('');
  });

  it('pauses the countdown while the pointer is over the toast', () => {
    const { fixture, service, element, titles } = setup();
    service.success('Guardado');
    fixture.detectChanges();
    const toast = element.querySelector('.toast')!;

    vi.advanceTimersByTime(3000);
    toast.dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(10_000);
    expect(titles()).toEqual(['Guardado']);

    toast.dispatchEvent(new MouseEvent('mouseleave'));
    vi.advanceTimersByTime(900);
    expect(titles()).toEqual(['Guardado']);

    vi.advanceTimersByTime(300);
    expect(titles()).toEqual([]);
  });
});
