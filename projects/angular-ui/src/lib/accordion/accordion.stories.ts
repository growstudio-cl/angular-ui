import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiAccordion, UiAccordionItem } from './accordion';

const meta: Meta = {
  title: 'Datos/Accordion',
  decorators: [moduleMetadata({ imports: [UiAccordion, UiAccordionItem] })],
};
export default meta;

const story = (attributes: string, value: string[]): StoryObj => ({
  render: () => ({
    props: { value },
    template: `
      <ui-accordion class="w-[480px]" ${attributes} [value]="value">
        <ng-template uiAccordionItem="envio" label="¿Cuánto demora el envío?">
          Despachamos en 48 horas hábiles. En regiones puede tardar hasta 5 días.
        </ng-template>
        <ng-template uiAccordionItem="pago" label="¿Qué medios de pago aceptan?">
          Tarjetas de crédito, débito y transferencia bancaria.
        </ng-template>
        <ng-template uiAccordionItem="cambios" label="¿Puedo cambiar un producto?">
          Sí, tienes 30 días desde que lo recibes. Debe estar sin uso y con su etiqueta.
        </ng-template>
        <ng-template uiAccordionItem="factura" label="Facturación" [disabled]="true">No disponible.</ng-template>
      </ui-accordion>
    `,
  }),
});

export const Lineas = story('', ['envio']);
export const Tarjetas = story('variant="card"', ['envio']);
export const VariasAbiertas = story('[multiple]="true"', ['envio', 'pago']);

export const ConDescripcion: StoryObj = {
  render: () => ({
    template: `
      <ui-accordion class="w-[480px]" variant="card">
        <ng-template uiAccordionItem="tienda" label="Datos de la tienda" description="Nombre, dirección y horario">
          Se muestran en tu catálogo público.
        </ng-template>
        <ng-template uiAccordionItem="avisos" label="Avisos" description="Correos y notificaciones">
          Elige qué quieres que te avisemos.
        </ng-template>
      </ui-accordion>
    `,
  }),
};
