# @growstudio/angular-ui

Componentes para Angular 22 con Tailwind CSS 4 que se **copian a tu proyecto**. No es una dependencia: el código queda en tu carpeta y lo puedes cambiar como quieras.

## Empezar

En un proyecto Angular con Tailwind CSS 4:

```bash
npx @growstudio/angular-ui init
```

Crea `angular-ui.json`, copia los colores a `src/app/ui/styles` y los importa en `src/styles.css`.

## Agregar componentes

```bash
npx @growstudio/angular-ui add button input dialog
```

Cada componente queda en `src/app/ui/<nombre>/`, junto con lo que necesita. Úsalo como cualquier componente tuyo:

```ts
import { UiButton } from './ui/button/button';

@Component({
  imports: [UiButton],
  template: `<ui-button>Guardar</ui-button>`,
})
```

## Comandos

| Comando | Qué hace |
|---|---|
| `init` | Prepara el proyecto. `--dir` cambia la carpeta y `--css` la hoja de estilos |
| `add <nombres...>` | Copia componentes. `--all` copia todos, `--with-tests` también sus pruebas |
| `list` | Muestra los componentes y marca los que ya tienes |
| `diff` | Muestra qué archivos cambiaste respecto del catálogo |

Si un archivo ya existe y lo modificaste, `add` no lo toca. Para reemplazarlo usa `--overwrite`.

## Colores

Están en `src/app/ui/styles/theme.css` y se nombran por su uso: `bg-primary`, `text-subtle`, `border-line`. Cámbialos ahí para adaptar los componentes a tu marca.

Las fuentes son Figtree y DM Sans (`@fontsource-variable/figtree` y `@fontsource-variable/dm-sans`). Si no las instalas, se usan las del sistema.

## Licencia

MIT © Grow Studio SpA
