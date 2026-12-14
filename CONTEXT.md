# CONTEXT: reglas del proyecto

**@growstudio/angular-ui**: componentes para **Angular 22 + Tailwind 4**, documentados en **Storybook**. Como shadcn, no se instalan como dependencia: un CLI (`npx @growstudio/angular-ui add button`) copia el código al proyecto, que pasa a ser de quien lo usa.

## 1. Orden de las clases de Tailwind

Escribir siempre las clases en este orden:

```
[flex] [width - height] [font weight - text size - text color] [text transform] [margin - padding] [rounded - transitions - shadow - overflow] [gap] [border - border color] [background] [relative - absolute] [z-index] [hover - focus]
```

| Grupo | Incluye |
|---|---|
| flex | `flex`, `inline-flex`, `grid`, `grid-cols-*`, `block`, `hidden`, `flex-col`, `items-*`, `justify-*`, `self-*`, `shrink-*` |
| width - height | `w-*`, `h-*`, `size-*`, `min-*`, `max-*` |
| font - text | `font-*`, `text-{tamaño}`, `text-{color}`, `text-center` |
| text transform | `uppercase`, `tracking-*`, `leading-*`, `whitespace-*`, `truncate` |
| margin - padding | `m*-*`, `p*-*` |
| rounded … overflow | `rounded-*`, `transition-*`, `duration-*`, `shadow-*`, `overflow-*` |
| gap | `gap-*` |
| border | `border*`, `border-{color}` |
| background | `bg-*` |
| relative - absolute | `relative`, `absolute`, `fixed`, `inset-*`, `top/right/bottom/left-*`, `translate-*` |
| z-index | `z-*` |
| hover - focus | `hover:*`, `focus:*`, `aria-*`, `data-*`, `disabled:*`, `group-*` |

- Las variantes responsivas (`sm:`, `md:`) van junto a su clase base.
- No usar `prettier-plugin-tailwindcss`.
- Ejemplo:

```html
<button class="flex w-full h-11 font-semibold text-sm text-ink px-5 rounded-full transition-colors gap-2 border border-zinc-300 bg-white relative z-10 hover:bg-mist">
```

## 2. Sin comentarios en el código

El código debe explicarse con buenos nombres. Lo que necesite explicación se documenta aquí o en una historia de Storybook.

## 3. Idioma

- Código en inglés: archivos, componentes, props, tipos y variables.
- Los textos visibles de los componentes no se escriben en las plantillas: van en `projects/angular-ui/src/lib/i18n/messages.ts`, en español (`UI_MESSAGES_ES`) y en inglés (`UI_MESSAGES_EN`). Un texto nuevo se agrega a la interfaz `UiMessages` y a los dos diccionarios.
- Los componentes los leen con `protected readonly t = inject(UI_MESSAGES);` y en la plantilla `{{ t.close }}`. Las fechas y los números usan `t.locale` con `Intl`.
- El idioma lo elige la app con `provideUiLocale('en')`; si no, se toma del `lang` del `<html>`; si no, español.
- Los `input` con texto por defecto (`placeholder`, `searchPlaceholder`, `emptyText`, `label` del spinner, `totalLabel`) quedan sin valor y la plantilla usa `placeholder() ?? t.selectOption`: así lo que pase quien usa el componente tiene prioridad.
- `i18n` es una carpeta interna: no aparece en `list`, pero `add` la copia con cualquier componente que la use.
- Los textos de las historias de Storybook siguen en español. La barra de Storybook tiene un selector "Idioma" (Español / English) para ver los componentes en los dos idiomas.

## 4. Componentes

- Viven en `projects/angular-ui/src/lib/<nombre>/`. Cada carpeta es un componente que el CLI puede copiar.
- Entre componentes se importan con rutas relativas (`../button/button`): así funcionan igual al copiarlos. Las dependencias se calculan solas a partir de esas importaciones.
- Nada de alias (`@/`) ni paquetes externos aparte de Angular y rxjs.
- Selector con prefijo `ui-` y clase `Ui<Nombre>`: `ui-input`, `ui-button`.
- **Sin librerías de UI, íconos ni utilidades de clases.** Antes de agregar una dependencia, preguntar.
- Íconos como SVG en línea.
- Entradas con `input()`, `model()` y `output()`; estado con `signal()` y `computed()`; dependencias con `inject()`.
- Variantes (`variant`, `size`, `radius`) como tipos unión y un mapa de clases por valor.
- Cada componente tiene su `<nombre>.stories.ts` con todas sus variantes.
- Cada componente tiene su `<nombre>.spec.ts`. Todo cambio de comportamiento agrega o actualiza pruebas, y `npm test` pasa antes de subir.
- Antes de crear un componente, revisar si ya existe uno que sirva.

## 5. Formularios

- Signal forms: `<ui-input label="Correo" type="email" [formField]="loginForm.email" />`.
- Reglas en `projects/angular-ui/src/lib/validations.ts`. Las reglas no llevan mensaje fijo: el campo arma el texto según el tipo de error (`required`, `email`, `minLength`…) con `validationText()` de `i18n/messages.ts`, en el idioma activo. Si una regla recibe un mensaje propio, se muestra ese.
- `validationText(error, mensajes, contexto)`: el contexto `check` (casillas) convierte `required` en "Debes aceptar…", `list` (multi-select) en "Elige al menos…" y `code` (OTP) da "El código tiene N caracteres".
- Los campos usan las clases de `projects/angular-ui/src/lib/field-classes.ts`.
- Listas: `<ui-select label="Plan" [options]="plans" [formField]="form.plan" />`. Cada opción es `{ value, label, group?, disabled? }`.
- `[searchable]="true"` agrega buscador. `ui-multi-select` es igual, con casillas y un `string[]`.
- `<ui-checkbox label="Acepto" [formField]="form.terms" />`. Para exigirlo: `acceptedField`; para una selección múltiple: `selectionField`.
- Formularios con `novalidate`: los errores los muestra la app, no el navegador.

- `ui-input`: `type` `text`, `email`, `password`, `tel`, `url` o `search`; `prefix`, `suffix` y contador automático con `maxLength`.
- `<ui-number-input label="Precio" prefix="$" [formField]="form.price" />`: valor `number | null`, con `decimals`, `step` y `stepper`. Validar con `numberField`.
- `<ui-otp-input label="Código" [formField]="form.code" />` para códigos de verificación: `length` (6), `groupSize`, `mode` `numeric` o `alphanumeric` y `(completed)`. Validar con `codeField`.
- `<ui-radio-group label="Plan" [options]="plans" [formField]="form.plan" />`, con `variant="card"` y `orientation="horizontal"`.
- `<ui-switch label="Avisos" [formField]="form.alerts" />`, con `size` y `labelPosition="start"` para listas de ajustes.

## Diálogo

`<ui-dialog [(open)]="abierto" title="..." size="sm|md|lg|xl">`, con los botones marcados `dialog-footer`. `[alert]="true"` para confirmaciones: sin X y sin cerrar al pulsar fuera. Envolver el contenido en `<ng-template uiDialogContent>` para crearlo solo al abrir. Un toast no se ve por encima de un diálogo abierto: cerrar primero.

## Sheet y drawer

`<ui-sheet [(open)]="abierto" title="..." side="right|left|top|bottom" size="sm|md|lg">`, con los botones marcados `sheet-footer` y el contenido en `<ng-template uiSheetContent>`. Con `side="bottom"` es un drawer: tiene asa y se cierra arrastrando. `size` solo aplica a los lados. Para confirmaciones usar `ui-dialog` con `[alert]="true"`.

## Acordeón

`<ui-accordion [(value)]="abiertos" variant="line|card" [multiple]="false">` con un `<ng-template uiAccordionItem="id" label="..." description="...">` por sección. `value` es un `string[]`; el contenido solo se crea la primera vez que se abre.

## Rendimiento

- Angular 22 va en `OnPush` y sin zone.js: el estado vive en signals.
- Los listeners de `document` y `window` se registran solo mientras hacen falta y se quitan al cerrar.
- Animar solo `transform` y `opacity`. Excepción: el despliegue de `ui-accordion` anima la altura con `grid-template-rows`.
- Gráficos sin librerías. En las páginas, envolverlos en `@defer (on viewport)`.
- Colores de series en `chart/scale.ts`, validados para daltonismo: no cambiarlos a ojo.

## Otros componentes

| Componente | Uso |
|---|---|
| `ui-card` | `title`, `description`, `variant`, `size`; huecos `card-media`, `card-action` y `card-footer`. Para enviar desde el pie, el `<form>` envuelve la tarjeta |
| `ui-date-picker` | Valor `'AAAA-MM-DD'`, con `minDate` y `maxDate` |
| `ui-date-range-picker` | Valor `{ from, to }` |
| `ui-file-upload` | Valor `File[]`; `variant="dropzone"` o `"avatar"`, `accept`, `maxSizeMb` |
| `ui-badge` | `variant`, `size`, `dot` |
| `ui-avatar` y `ui-avatar-group` | `name` (iniciales), `src`, `size`, `shape`, `status` |
| `ui-alert` | Aviso fijo en la página: `title`, `description`, `variant`, `dismissible`, hueco `alert-action` |
| `ui-skeleton` | `shape`: `line`, `circle`, `block`; el contenedor lleva `aria-busy` |
| `ui-dropdown-menu` | Disparador con `menu-trigger` y `<ng-template uiMenuContent>`; dentro `uiMenuItem`, `uiMenuCheckbox`, `uiMenuRadio`, `ui-menu-label`, `ui-menu-separator`, `uiMenuShortcut`. Se importa `UI_DROPDOWN_MENU` |
| `ui-data-table` | `columns` `{ key, label, value?, format?, sortable?, hideable?, align?, bold? }`, `rows`, `actions` por fila; `searchable`, `selectable` con `[(selected)]`, `columnToggle`; celdas propias con `<ng-template uiCell="clave" let-row>`; huecos `table-filters`, `table-actions` y `table-bulk`. Cada fila necesita `id` o `rowId`. Con `[manual]="true"` y `total`, el servidor busca, ordena y pagina |
| `ui-separator` | `orientation`, `variant` (`solid`, `dashed`), `label` para texto al centro. Con `[decorative]="false"` lo anuncian los lectores de pantalla |
| `ui-progress` | `value`, `max`, `variant`, `size`, `indeterminate` |
| `ui-chart` | `type` `bar`, `line` o `area`; `categories`, `series`, `format`, `stacked`, `curve`, `dots`, `yAxis`. Dentro de una `ui-card`. En barras resalta la última categoría (o la que se señala). Máximo 4 series, el resto va a "Otros". Valores desde 0 |
| `ui-donut-chart` | `items` `{ label, value }`, `totalLabel` |
| `uiTooltip` | Directiva: `uiTooltip="Texto"`, `uiTooltipPosition` |
| `ui-breadcrumb` | `items` `{ label, link? }`, `separator`, `maxItems`, `homeIcon` |
| `ui-header` | `links`, `variant` (`default`, `floating`, `dark`), `sticky`, `menuButton` con `(menu)`; huecos `header-brand` y `header-actions` |
| `ui-sidebar` | `sections` con `items` (`label`, `icon` como trazo SVG, `link`, `badge`, `children`), `variant`, `[(collapsed)]`; los grupos se separan con una línea y `showLabels` muestra sus títulos; `toggle()` colapsa o abre el panel en celular; huecos `sidebar-brand`, `sidebar-mark`, `sidebar-footer` |
| `ui-tabs` | Un `<ng-template uiTab="id" label="...">` por pestaña; solo se crea la activa |

- En un control de signal forms no usar los nombres `min` ni `max`: están reservados para validaciones.
- Un input llamado `title` necesita `'[attr.title]': 'null'` en el host, o el navegador muestra un globo.

## Avisos (toast)

La app pone `<ui-toaster />` una vez, en su componente raíz. Se usa con `ToastService`.

| Método | Uso |
|---|---|
| `success`, `info` | Resultado de una acción (blanco) |
| `error` | Algo falló (rojo). El color lo decide el tono, no hay variantes |
| `promise(tarea, { loading, success, error })` | Procesos: muestra el spinner y lo reemplaza por el resultado |

- Opciones: `actions` (botones) e `icon: false`.
- Un toast con botones no se cierra solo; a partir de 3, los siguientes esperan en cola.
- Borrar o cualquier acción irreversible no se confirma con un toast. Se hace y se ofrece "Deshacer", o se confirma con un diálogo.
- Los errores de un formulario van dentro del formulario, con `ui-field-error`.

## 6. Diseño

Sigue el estilo de la landing de Grow Studio.

| Elemento | Valor |
|---|---|
| Texto | Figtree |
| Títulos | DM Sans |
| Alturas de control | 28px (`xs`, solo botones), 36px (`sm`), 44px (`md`), 48px (`lg`) |
| Radio | `rounded-xl` en campos, `rounded-full` en botones |
| Deshabilitado (botones y campos) | fondo `disabled` y texto `subtle`; el botón `ghost`, solo texto `ghost` |

- El texto de los campos es de 16px en celular (menos hace que iOS haga zoom) y 13px desde `sm`.
- Todo botón que solo tenga un ícono lleva `label`.
- Foco del teclado: anillo verde `brand` en todo; los campos usan su propio anillo gris.
- Los botones que envían un formulario llevan `[loading]="miForm().submitting()"`.

### Colores

Todos los colores están en `projects/angular-ui/styles/theme.css` y se nombran por su uso. En los componentes no se escriben colores de Tailwind (`zinc-200`, `white`) ni hexadecimales: `npm test` lo revisa con `scripts/check-colors.mjs`.

| Uso | Nombres |
|---|---|
| Texto | `ink`, `body`, `muted`, `subtle`, `faint`, `ghost` |
| Fondos | `surface`, `surface-subtle`, `surface-muted`, `surface-strong` |
| Bordes | `line-subtle`, `line`, `line-strong`, `line-hover`, `line-focus` |
| Acción principal | `primary`, `primary-hover`, `on-primary` |
| Zonas oscuras | `inverse`, `on-inverse`, `on-inverse-muted` |
| Controles | `fill`, `disabled`, `control`, `control-hover`, `control-strong` |
| Marca y capas | `brand`, `focus-ring`, `overlay`, `shade`, `avatar` |
| Estados | `danger`, `success`, `warning`, `info`, con `-ink`, `-soft` y `-line` |
| Gráficos | `chart-1` a `chart-4`, validados para daltonismo |

Para otra marca basta con redefinir las variables, en toda la app o en un contenedor:

```css
:root {
  --color-primary: #1d4ed8;
  --color-primary-hover: #1e40af;
  --color-brand: #1d4ed8;
}
```

No hay modo oscuro todavía.

## 7. Comandos

| Comando | Qué hace |
|---|---|
| `npm run build` | Compila los componentes y arma el CLI con su catálogo en `dist/cli` |
| `npm run storybook` | Storybook en el puerto 6006 |
| `npm run build-storybook` | Storybook estático en `storybook-static` |
| `npm test` | Revisa los colores y corre las pruebas del CLI y de los componentes |

- Estructura: componentes en `projects/angular-ui/src/lib`, estilos en `projects/angular-ui/styles`, CLI en `cli/`, páginas de Storybook en `docs` y logos en `public/brand`.
- Versiones con SemVer en `cli/package.json`. Se publica creando un release en GitHub.
- Las pruebas de los componentes también corren en el proyecto de quien las copia con `--with-tests`: no dependen de nada del repositorio.

## 8. Git y secretos

- Conventional Commits (`feat:`, `fix:`, `docs:`…).
- Commit y push solo cuando se pidan.
- Nunca subir secretos ni archivos `.env`.
