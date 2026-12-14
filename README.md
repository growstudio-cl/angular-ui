# angular-ui

Componentes para Angular 22 con Tailwind CSS 4. Sin librerías de interfaz, accesibles y con un solo archivo de colores.

## Instalar en una app

1. Agrega la librería y Tailwind:

   ```bash
   npm install angular-ui tailwindcss @tailwindcss/postcss
   ```

2. En `src/styles.css`:

   ```css
   @import 'tailwindcss';
   @import 'angular-ui/styles/angular-ui.css';
   ```

   `angular-ui.css` trae los colores y le indica a Tailwind dónde están las clases de los componentes.

3. Las fuentes son Figtree y DM Sans. Instálalas con `@fontsource-variable/figtree` y `@fontsource-variable/dm-sans`, o define `--font-sans` y `--font-display` con las tuyas.

4. Si usas avisos, pon `<ui-toaster />` una vez en el componente raíz.

## Usar

```ts
import { UiButton, UiInput } from 'angular-ui';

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

## Desarrollo

| Comando | Qué hace |
|---|---|
| `npm run storybook` | Storybook en http://localhost:6006 |
| `npm test` | Revisa los colores y corre las pruebas |
| `npm run build` | Compila el paquete en `dist/angular-ui` |

Las reglas del proyecto están en [CONTEXT.md](CONTEXT.md).
