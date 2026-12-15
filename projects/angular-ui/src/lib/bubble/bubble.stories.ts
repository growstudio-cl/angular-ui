import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UI_BUBBLE } from './bubble';

const meta: Meta = {
  title: 'Datos/Bubble',
  decorators: [moduleMetadata({ imports: [UI_BUBBLE] })],
};
export default meta;

export const Variantes: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-3">
        <ui-bubble>default: tu mensaje</ui-bubble>
        <ui-bubble variant="secondary">secondary: la respuesta habitual</ui-bubble>
        <ui-bubble variant="muted">muted: un dato de apoyo</ui-bubble>
        <ui-bubble variant="tinted">tinted: con el color principal suave</ui-bubble>
        <ui-bubble variant="outline">outline: contenido secundario</ui-bubble>
        <ui-bubble variant="ghost">ghost: texto sin marco, a todo el ancho</ui-bubble>
        <ui-bubble variant="destructive">destructive: no se pudo enviar el mensaje</ui-bubble>
      </div>
    `,
  }),
};

export const Alineacion: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-3">
        <ui-bubble variant="secondary">Hola, ¿en qué te ayudo?</ui-bubble>
        <ui-bubble align="end">Quiero cambiar la dirección de mi pedido.</ui-bubble>
      </div>
    `,
  }),
};

export const Conversacion: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-4">
        <ui-bubble-group>
          <ui-bubble variant="secondary">Hola, soy Ana de soporte.</ui-bubble>
          <ui-bubble variant="secondary">Vi que tu pedido #1043 está detenido.</ui-bubble>
          <ui-bubble variant="secondary">¿Quieres que lo despachemos a otra dirección?</ui-bubble>
        </ui-bubble-group>
        <ui-bubble-group>
          <ui-bubble align="end">Sí, por favor.</ui-bubble>
          <ui-bubble align="end">A Av. Providencia 1234, Santiago.</ui-bubble>
        </ui-bubble-group>
        <ui-bubble variant="secondary">
          Listo, sale mañana.
          <ui-bubble-reactions label="Reacciones: pulgar arriba y corazón"><span>👍</span><span>❤️</span></ui-bubble-reactions>
        </ui-bubble>
      </div>
    `,
  }),
};

export const Reacciones: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-3">
        <ui-bubble variant="secondary">
          Subí las fotos nuevas del catálogo.
          <ui-bubble-reactions label="Reacciones: fuego, ojos y 2 más"><span>🔥</span><span>👀</span><span class="text-subtle">+2</span></ui-bubble-reactions>
        </ui-bubble>
        <ui-bubble align="end">
          ¡Se ven increíbles!
          <ui-bubble-reactions align="start" label="Reacciones: pulgar arriba"><span>👍</span></ui-bubble-reactions>
        </ui-bubble>
        <ui-bubble variant="secondary">
          Reacción arriba.
          <ui-bubble-reactions side="top" label="Reacciones: sorpresa"><span>😮</span></ui-bubble-reactions>
        </ui-bubble>
      </div>
    `,
  }),
};

export const PosicionDeReacciones: StoryObj = {
  args: { variant: 'secondary', bubbleAlign: 'start', side: 'bottom', align: 'end' },
  argTypes: {
    variant: { name: 'variant (burbuja)', control: 'select', options: ['default', 'secondary', 'muted', 'tinted', 'outline', 'destructive'] },
    bubbleAlign: { name: 'align (burbuja)', control: 'inline-radio', options: ['start', 'end'] },
    side: { name: 'side (reacciones)', control: 'inline-radio', options: ['top', 'bottom'] },
    align: { name: 'align (reacciones)', control: 'inline-radio', options: ['start', 'end'] },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="w-96">
        <ui-bubble [variant]="variant" [align]="bubbleAlign">
          Cambia la posición en los controles de abajo.
          <ui-bubble-reactions [side]="side" [align]="align" label="Reacciones: pulgar arriba y corazón"><span>👍</span><span>❤️</span></ui-bubble-reactions>
        </ui-bubble>
      </div>
    `,
  }),
};

export const EnlacesYBotones: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-2">
        <ui-bubble variant="secondary">¿Con qué te ayudo?</ui-bubble>
        <button uiBubble type="button" variant="outline">Seguir mi pedido</button>
        <button uiBubble type="button" variant="outline">Cambiar la dirección</button>
        <a uiBubble variant="outline" href="#">Ver preguntas frecuentes</a>
      </div>
    `,
  }),
};

export const Asistente: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-3">
        <ui-bubble align="end">¿Cómo agrego un botón?</ui-bubble>
        <ui-bubble variant="ghost">
          <p class="m-0">Cópialo a tu proyecto con el CLI:</p>
          <pre class="text-xs text-on-inverse mt-2 p-3 rounded-xl overflow-x-auto bg-inverse"><code>npx &#64;growstudio/angular-ui add button</code></pre>
        </ui-bubble>
      </div>
    `,
  }),
};
