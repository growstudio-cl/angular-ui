import { Component, inject } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { ToastService } from './toast.service';
import { UiToaster } from './toaster';

@Component({
  selector: 'app-toaster-demo',
  imports: [UiButton, UiToaster],
  template: `
    <div class="flex flex-wrap items-center justify-center gap-3">
      <ui-button (click)="tones()">Tonos</ui-button>
      <ui-button variant="outline" (click)="actions()">Con botones</ui-button>
      <ui-button variant="outline" (click)="titleOnly()">Solo título</ui-button>
      <ui-button variant="outline" (click)="withoutIcon()">Sin icono</ui-button>
      <ui-button variant="outline" (click)="createEvent()">Crear evento</ui-button>
      <ui-button variant="outline" (click)="failedEvent()">Evento con error</ui-button>
    </div>
    <ui-toaster />
  `,
})
class Demo {
  private readonly toast = inject(ToastService);

  tones(): void {
    this.toast.success('Perfil actualizado', 'Tus cambios ya están guardados.');
    this.toast.error('No pudimos procesar el pago', 'Revisa los datos de tu tarjeta.');
    this.toast.info('Nueva versión disponible', 'Recarga la página para actualizar.');
  }

  actions(): void {
    this.toast.info('Camila te invitó', 'Al equipo de Diseño.', {
      actions: [{ label: 'Aceptar' }, { label: 'Rechazar' }],
    });
    this.toast.success('Foto borrada', undefined, { actions: [{ label: 'Deshacer' }] });
    this.toast.error('No se subió la foto', 'Revisa tu conexión.', {
      actions: [{ label: 'Reintentar' }, { label: 'Cancelar' }],
    });
  }

  titleOnly(): void {
    this.toast.success('Cambios guardados');
    this.toast.success('Agregado al carrito', undefined, { actions: [{ label: 'Ver' }] });
  }

  withoutIcon(): void {
    this.toast.info('Enlace copiado', undefined, { icon: false });
    this.toast.info('Reunión agendada', 'Jueves a las 10:00.', { icon: false });
    this.toast.info('Factura disponible', 'Noviembre, N.º 1024.', { icon: false, actions: [{ label: 'Descargar' }] });
  }

  createEvent(): void {
    this.toast.promise(this.wait(3000), {
      loading: 'Creando evento...',
      success: 'Evento creado',
      error: 'No se pudo crear el evento',
    });
  }

  failedEvent(): void {
    this.toast.promise(this.wait(3000, true), {
      loading: 'Creando evento...',
      success: 'Evento creado',
      error: 'No se pudo crear el evento',
    });
  }

  private wait(ms: number, fail = false): Promise<void> {
    return new Promise((resolve, reject) => setTimeout(() => (fail ? reject(new Error()) : resolve()), ms));
  }
}

const meta: Meta<Demo> = { title: 'Alertas/Toast', component: Demo };
export default meta;

const open = (label: string): StoryObj<Demo> => ({
  play: async ({ canvasElement }) => {
    const buttons = [...canvasElement.querySelectorAll('button')];
    buttons.find((button) => button.textContent?.trim() === label)?.click();
  },
});

export const Botones: StoryObj<Demo> = {};
export const Tonos = open('Tonos');
export const ConBotones = open('Con botones');
export const SoloTitulo = open('Solo título');
export const SinIcono = open('Sin icono');
export const Cargando = open('Crear evento');
export const CargaFallida = open('Evento con error');
