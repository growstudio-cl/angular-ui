# @growstudio/angular-ui

Componentes para Angular 22 con Tailwind CSS 4. Sin librerías de interfaz, accesibles y con un solo archivo de colores.

## Instalar en una app

1. Agrega la librería y Tailwind:

   ```bash
   npm install @growstudio/angular-ui tailwindcss @tailwindcss/postcss
   ```

2. En `src/styles.css`:

   ```css
   @import 'tailwindcss';
   @import '@growstudio/angular-ui/styles/angular-ui.css';
   ```

   `angular-ui.css` trae los colores y le indica a Tailwind dónde están las clases de los componentes.

3. Las fuentes son Figtree y DM Sans. Instálalas con `@fontsource-variable/figtree` y `@fontsource-variable/dm-sans`, o define `--font-sans` y `--font-display` con las tuyas.

4. Si usas avisos, pon `<ui-toaster />` una vez en el componente raíz.

## Usar

```ts
import { UiButton, UiInput } from '@growstudio/angular-ui';

@Component({
  imports: [UiButton, UiInput],
  template: `<ui-button>Guardar</ui-button>`,
})
```

## Cambiar los colores

Redefine las variables de `theme.css` en tu `styles.css`:

```css
:root {
  --color-primary: #1d4ed8;
  --color-primary-hover: #1e40af;
  --color-brand: #1d4ed8;
}
```

La lista completa está en Storybook, en Fundamentos/Colores.

Documentación y código: https://github.com/growstudio-cl/angular-ui

## Licencia

MIT © Grow Studio SpA
