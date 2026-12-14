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

## Idioma

Los textos de los componentes (botones de las tablas, avisos para lectores de pantalla, mensajes de error, fechas y números) vienen en español y en inglés. El idioma se elige así:

1. `provideUiLocale('en')` en la configuración de la app.
2. Si no hay nada configurado, el atributo `lang` del `<html>`.
3. Si no hay `lang`, español.

```ts
import { provideUiLocale } from './ui/i18n/messages';

export const appConfig: ApplicationConfig = {
  providers: [provideUiLocale('en')],
};
```

Para cambiar algunos textos, pásalos como segundo argumento: `provideUiLocale('es', { loading: 'Un momento...' })`. Para otro idioma, agrega un diccionario en `ui/i18n/messages.ts`, que ahora es tuyo. Los `input` de cada componente (`placeholder`, `emptyText`…) siguen teniendo prioridad.

## Colores

Están en `src/app/ui/styles/theme.css` y se nombran por su uso: `bg-primary`, `text-subtle`, `border-line`. Cámbialos ahí para adaptar los componentes a tu marca.

Las fuentes son Figtree y DM Sans (`@fontsource-variable/figtree` y `@fontsource-variable/dm-sans`). Si no las instalas, se usan las del sistema.

## Desarrollo

| Comando | Qué hace |
|---|---|
| `npm run storybook` | Storybook en http://localhost:6006 |
| `npm test` | Revisa los colores y corre las pruebas del CLI y de los componentes |
| `npm run build` | Compila los componentes y arma el paquete del CLI en `dist/cli` |

- El código fuente de los componentes está en `projects/angular-ui/src/lib`; el catálogo se genera desde ahí con `scripts/build-registry.mjs`.
- Para publicar una versión: sube `version` en `cli/package.json`, súbelo a `main` y crea un release `v<versión>` en GitHub. La acción publica en npm con trusted publishing (sin tokens) y falla si la versión no coincide con el release.
- Las reglas del proyecto están en [CONTEXT.md](CONTEXT.md).

## Licencia

MIT © Grow Studio SpA
