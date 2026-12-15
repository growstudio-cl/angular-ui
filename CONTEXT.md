# CONTEXT: project rules

**@growstudio/angular-ui**: components for **Angular 22 + Tailwind 4**, documented in **Storybook**. Like shadcn, they are not installed as a dependency: a CLI (`npx @growstudio/angular-ui add button`) copies the code into the project, which then belongs to whoever uses it.

## 1. Tailwind class order

Always write classes in this order:

```
[flex] [width - height] [font weight - text size - text color] [text transform] [margin - padding] [rounded - transitions - shadow - overflow] [gap] [border - border color] [background] [relative - absolute] [z-index] [hover - focus]
```

| Group | Includes |
|---|---|
| flex | `flex`, `inline-flex`, `grid`, `grid-cols-*`, `block`, `hidden`, `flex-col`, `items-*`, `justify-*`, `self-*`, `shrink-*` |
| width - height | `w-*`, `h-*`, `size-*`, `min-*`, `max-*` |
| font - text | `font-*`, `text-{size}`, `text-{color}`, `text-center` |
| text transform | `uppercase`, `tracking-*`, `leading-*`, `whitespace-*`, `truncate` |
| margin - padding | `m*-*`, `p*-*` |
| rounded … overflow | `rounded-*`, `transition-*`, `duration-*`, `shadow-*`, `overflow-*` |
| gap | `gap-*` |
| border | `border*`, `border-{color}` |
| background | `bg-*` |
| relative - absolute | `relative`, `absolute`, `fixed`, `inset-*`, `top/right/bottom/left-*`, `translate-*` |
| z-index | `z-*` |
| hover - focus | `hover:*`, `focus:*`, `aria-*`, `data-*`, `disabled:*`, `group-*` |

- Responsive variants (`sm:`, `md:`) go next to their base class.
- Do not use `prettier-plugin-tailwindcss`.
- Example:

```html
<button class="flex w-full h-11 font-semibold text-sm text-ink px-5 rounded-full transition-colors gap-2 border border-zinc-300 bg-white relative z-10 hover:bg-mist">
```

## 2. No comments in the code

Code should be explained through good names. Anything that needs explanation is documented here or in a Storybook story.

## 3. Language

- Code in English: files, components, props, types and variables.
- The visible texts of the components are not written in the templates: they go in `projects/angular-ui/src/lib/i18n/messages.ts`, in Spanish (`UI_MESSAGES_ES`) and in English (`UI_MESSAGES_EN`). A new text is added to the `UiMessages` interface and to both dictionaries.
- Components read them with `protected readonly t = inject(UI_MESSAGES);` and in the template `{{ t.close }}`. Dates and numbers use `t.locale` with `Intl`.
- The app chooses the language with `provideUiLocale('en')`; otherwise it is taken from the `lang` of `<html>`; otherwise Spanish.
- Inputs with a default text (`placeholder`, `searchPlaceholder`, `emptyText`, the spinner `label`, `totalLabel`) have no value and the template uses `placeholder() ?? t.selectOption`: this way whatever the component user passes takes priority.
- `i18n` is an internal folder: it does not appear in `list`, but `add` copies it with any component that uses it.
- Everything in Storybook is in English: titles, story names, labels, sample data and docs pages. Only the components' own texts follow the "Language" selector in the toolbar (English by default, or Español).
- Storybook order follows shadcn: Introduction, Foundations (Colors, Themes) and then every component under Components, A to Z, and the charts under Charts. The order comes from the `stories` list in `.storybook/main.ts`; component names use spaces (`Data Table`, `Radio Group`).

## 4. Components

- They live in `projects/angular-ui/src/lib/<name>/`. Each folder is a component the CLI can copy.
- Components import each other with relative paths (`../button/button`): this way they work the same when copied. Dependencies are calculated automatically from those imports.
- No aliases (`@/`) and no external packages apart from Angular and rxjs.
- Selector with the `ui-` prefix and class `Ui<Name>`: `ui-input`, `ui-button`.
- **No UI libraries, icon sets or class utilities.** Before adding a dependency, ask.
- Icons as inline SVG.
- Inputs with `input()`, `model()` and `output()`; state with `signal()` and `computed()`; dependencies with `inject()`.
- Variants (`variant`, `size`, `radius`) as union types and a class map per value.
- Each component has its `<name>.stories.ts` with all its variants.
- Each component has its `<name>.spec.ts`. Every behavior change adds or updates tests, and `npm test` passes before pushing.
- Before creating a component, check whether an existing one already does the job.

## 5. Forms

- Signal forms: `<ui-input label="Email" type="email" [formField]="loginForm.email" />`.
- Rules in `projects/angular-ui/src/lib/validations.ts`. Rules carry no fixed message: the field builds the text from the error type (`required`, `email`, `minLength`…) with `validationText()` from `i18n/messages.ts`, in the active language. If a rule receives its own message, that message is shown.
- `validationText(error, messages, context)`: the `check` context (checkboxes) turns `required` into "You must accept…", `list` (multi-select) into "Choose at least…", and `code` (OTP) gives "The code has N characters".
- Fields use the classes in `projects/angular-ui/src/lib/field-classes.ts`.
- Lists: `<ui-select label="Plan" [options]="plans" [formField]="form.plan" />`. Each option is `{ value, label, group?, disabled? }`.
- `[searchable]="true"` adds a search box. `ui-multi-select` is the same, with checkboxes and a `string[]`.
- `<ui-checkbox label="I accept" [formField]="form.terms" />`. To require it: `acceptedField`; for a multiple selection: `selectionField`.
- Forms with `novalidate`: the app shows the errors, not the browser.

- `ui-input`: `type` `text`, `email`, `password`, `tel`, `url` or `search`; `prefix`, `suffix`, and an automatic counter with `maxLength`.
- `<ui-number-input label="Price" prefix="$" [formField]="form.price" />`: value `number | null`, with `decimals`, `step` and `stepper`. Validate with `numberField`.
- `<ui-otp-input label="Code" [formField]="form.code" />` for verification codes: `length` (6), `groupSize`, `mode` `numeric` or `alphanumeric`, and `(completed)`. Validate with `codeField`.
- `<ui-radio-group label="Plan" [options]="plans" [formField]="form.plan" />`, with `variant="card"` and `orientation="horizontal"`.
- `<ui-switch label="Alerts" [formField]="form.alerts" />`, with `size` and `labelPosition="start"` for settings lists.

## Dialog

`<ui-dialog [(open)]="isOpen" title="..." size="sm|md|lg|xl">`, with the buttons marked `dialog-footer`. `[alert]="true"` for confirmations: no X and no closing when clicking outside. Wrap the content in `<ng-template uiDialogContent>` so it is created only when opened. A toast is not shown above an open dialog: close it first.

## Sheet and drawer

`<ui-sheet [(open)]="isOpen" title="..." side="right|left|top|bottom" size="sm|md|lg">`, with the buttons marked `sheet-footer` and the content in `<ng-template uiSheetContent>`. With `side="bottom"` it is a drawer: it has a handle and closes by dragging. `size` only applies to the sides. For confirmations use `ui-dialog` with `[alert]="true"`.

## Accordion

`<ui-accordion [(value)]="openItems" variant="line|card" [multiple]="false">` with one `<ng-template uiAccordionItem="id" label="..." description="...">` per section. `value` is a `string[]`; the content is created only the first time it is opened.

## Performance

- Angular 22 runs in `OnPush` and without zone.js: state lives in signals.
- Listeners on `document` and `window` are registered only while needed and removed on close.
- Animate only `transform` and `opacity`. Exception: the expansion of `ui-accordion` animates height with `grid-template-rows`.
- Charts without libraries. On pages, wrap them in `@defer (on viewport)`.
- Charts follow HeroUI Pro's chart designs. Series colors (`chart-1` to `chart-4`) are HeroUI's blues: blue, light blue, dark blue and navy (lighter versions in dark mode). They do not follow `primary`; change them in `theme.css`.

## Other components

| Component | Usage |
|---|---|
| `ui-card` | `title`, `description`, `variant`, `size`; slots `card-media`, `card-action` and `card-footer`. To submit from the footer, the `<form>` wraps the card |
| `ui-date-picker` | Value `'YYYY-MM-DD'`, with `minDate` and `maxDate` |
| `ui-date-range-picker` | Value `{ from, to }` |
| `ui-file-upload` | Value `File[]`; `variant="dropzone"` or `"avatar"`, `accept`, `maxSizeMb` |
| `ui-badge` | `variant`, `size`, `dot` |
| `ui-avatar` and `ui-avatar-group` | `name` (initials), `src`, `size`, `shape`, `status` |
| `ui-alert` | Fixed notice on the page: `title`, `description`, `variant`, `dismissible`, slot `alert-action` |
| `ui-bubble` | Chat bubble, based on shadcn's Bubble. `variant` (`default`, `secondary`, `muted`, `tinted`, `outline`, `ghost`, `destructive`), `align` (`start`, `end`). Up to 80% of the row; `ghost` takes the full row without a frame. The `default` bubble uses its own `bubble` / `on-bubble` colors (blue), not `primary`. `<button uiBubble>` or `<a uiBubble>` for clickable bubbles. `ui-bubble-group` stacks consecutive bubbles from the same sender and squares their inner corners. `ui-bubble-reactions` hangs from the edge, overlapping it by 6px (inside the padding, never over the text). It is 24px tall at most and each emoji or counter goes in its own `<span>`: `side`, `align`, and `label` to announce them as one image. Import `UI_BUBBLE`. Avatars, names and times go outside the bubble |
| `ui-command` | Search and quick actions, based on shadcn's Command with the look of HeroUI's search. Inside: `ui-command-input` (`placeholder`; an `esc` button inside a dialog), `ui-command-filters` (`options` as strings or `{ value, label }`, `showAll`), `ui-command-list`, `ui-command-empty`, `ui-command-group` (`heading`), `ui-command-item` (`value`, `description`, `category`, `keywords`, `disabled`, `(selected)` with the value or the title; an SVG with `command-icon` goes in its box; the active item shows ↵ unless it has a `uiCommandShortcut`), `ui-command-separator`, `ui-command-footer` (Navigate/Open hints, extra content and `command-footer-end` on the right) and `kbd[uiCommandKbd]`. Filters by title, description and keywords ignoring case and accents, in the original order; `[filter]="false"` to filter on the server with `[(query)]`; `[(category)]` holds the active pill. Arrows, Home, End and Enter from the input. `ui-command-dialog` with `[(open)]` and `shortcut="k"` (⌘K / Ctrl K); it clears the search and the filter on close. Import `UI_COMMAND` |
| `ui-skeleton` | `shape`: `line`, `circle`, `block`; the container carries `aria-busy` |
| `ui-dropdown-menu` | Trigger with `menu-trigger` and `<ng-template uiMenuContent>`; inside, `uiMenuItem`, `uiMenuCheckbox`, `uiMenuRadio`, `ui-menu-label`, `ui-menu-separator`, `uiMenuShortcut`. Import `UI_DROPDOWN_MENU` |
| `ui-data-table` | `columns` `{ key, label, value?, format?, sortable?, hideable?, align?, bold? }`, `rows`, `actions` per row; `searchable`, `selectable` with `[(selected)]`, `columnToggle`; custom cells with `<ng-template uiCell="key" let-row>`; slots `table-filters`, `table-actions` and `table-bulk`. Each row needs `id` or `rowId`. With `[manual]="true"` and `total`, the server handles search, sorting and pagination |
| `ui-separator` | `orientation`, `variant` (`solid`, `dashed`), `label` for centered text. With `[decorative]="false"` screen readers announce it |
| `ui-progress` | `value`, `max`, `variant`, `size`, `indeterminate` |
| `ui-chart` | `type` `bar`, `line` or `area`; `categories`, `series`, `format`, `stacked`, `curve`, `dots`, `yAxis`. Inside a `ui-card`. In bars it highlights the last category (or the one indicated). Maximum 4 series, the rest go to "Others". Values start at 0 |
| `ui-donut-chart` | `items` `{ label, value }`, `totalLabel` |
| `ui-bar-chart`, `ui-line-chart`, `ui-area-chart`, `ui-composed-chart` | Share the engine in `chart/cartesian.ts` and its template. `label`, `categories`, `series` `{ name, values, color?, dashed?, type? }` (`type` `bar`, `line` or `area` only in the composed chart, bars by default), `height`, `format`, `stacked` (series of the same type), `curve` (`smooth`, `linear`, `step`), `dots`, `grid`, `xAxis`, `yAxis`, `legend` (on by default with more than one series, top right with round dots; in a card, put `ui-chart-legend` in `card-action`), `sparkline` (no axes, grid or legend), `tooltip`, `indicator`, `tooltipTemplate` (context `{ title, index, items }`), `tooltipLabel` and `tooltipFormat` (functions for the tooltip title and values). Areas are drawn behind the bars and lines in front. Lines and areas draw from left to right (`animate-chart-reveal`) and again when the data changes; bars grow one after another and morph when the data changes. Series can use `axis: 'right'` for a second scale, formatted with `formatRight`. Lines and areas run edge to edge; bars have fixed widths like HeroUI (a 16 px pill for one series, 10 px grouped, 32 px stacked). `ui-bar-chart` adds `orientation` (`vertical`, `horizontal`, without grid). Arrows, Home, End and Escape walk the categories |
| `ui-pie-chart` | `items` `{ label, value, color? }`, `innerRadius` (0 is a pie, 0.6 a donut), `padAngle`, `size`, `innerItems` (a second ring inside: nested donut), `legend` (`legend` and `values` centered below, `breakdown` as a side list with value and share, `none`). The donut is a thin ring (`innerRadius` 0.86) with round ends that starts at 3 o'clock and runs counterclockwise, `totalLabel`, `showTotal`, `tooltipTemplate`. Content with `chart-center` replaces the total |
| `ui-radar-chart` | `categories` (one axis each), `series`, `levels`, `grid` (`polygon`, `circle`), `fill`, `dots`, `radiusAxis`, `size`, `tooltipTemplate`, `tooltipLabel`, `tooltipFormat`. Legend top right |
| `ui-radial-chart` | `items` `{ label, value, max?, color? }`, `max`, `variant` (`ring`, `gauge` of 240°), `thickness`, `gap`, `size`, `legend` (a list with values below). The first item is the inner ring. The rings fill with `animate-chart-draw`. The center shows the active ring or content with `chart-center` |
| `ui-chart-legend` | Cartesian and radar legends sit top right, in the card header next to the title; pie and radial legends go below, as in HeroUI. `align` (`end`, `center`). Round color dots for `items` (series with `name` or slices with `label`, optional `color`); it assigns the same colors as the charts. Put it in the card header with `card-action` and set `[legend]="false"` on the chart |
| `ui-chart-filter` | Segmented buttons for the card header (`card-action`): `options` as strings or `{ value, label }`, `[(value)]`, `label` for screen readers. Arrows move the selection |
| `ui-chart-tooltip` | The card every chart uses: `title`, `items` `{ label, value, color? }` with the value already formatted, `indicator` (`dot`, `line`, `none`), `hideHeader`, projected content below. Use it inside a `tooltipTemplate` |
| `uiTooltip` | Directive: `uiTooltip="Text"`, `uiTooltipPosition` |
| `ui-breadcrumb` | `items` `{ label, link? }`, `separator`, `maxItems`, `homeIcon` |
| `ui-header` | `links`, `variant` (`default`, `floating`, `dark`), `sticky`, `menuButton` with `(menu)`; slots `header-brand` and `header-actions` |
| `ui-sidebar` | `sections` with `items` (`label`, `icon` as SVG stroke, `link`, `badge`, `children`), `variant`, `[(collapsed)]`; groups are separated by a line and `showLabels` shows their titles; `toggle()` collapses or opens the panel on mobile; slots `sidebar-brand`, `sidebar-mark` and `sidebar-footer` |
| `ui-tabs` | One `<ng-template uiTab="id" label="...">` per tab; only the active one is created |

- In a signal forms control do not use the names `min` or `max`: they are reserved for validations.
- An input named `title` needs `'[attr.title]': 'null'` on the host, or the browser shows a tooltip.

## Toasts

The app places `<ui-toaster />` once, in its root component. It is used through `ToastService`.

| Method | Usage |
|---|---|
| `success`, `info` | Result of an action (white) |
| `error` | Something failed (red). The color is set by the tone; there are no variants |
| `promise(task, { loading, success, error })` | Processes: shows the spinner and replaces it with the result |

- Options: `actions` (buttons) and `icon: false`.
- A toast with buttons does not close on its own; from 3 onward, the next ones wait in a queue.
- Deleting or any irreversible action is not confirmed with a toast. Do it and offer "Undo", or confirm with a dialog.
- Form errors go inside the form, with `ui-field-error`.

## 6. Design

Follows the style of the Angular UI landing page.

| Element | Value |
|---|---|
| Text | Figtree |
| Titles | DM Sans |
| Control heights | 28px (`xs`, buttons only), 36px (`sm`), 44px (`md`), 48px (`lg`) |
| Radius | `rounded-xl` on fields, `rounded-full` on buttons |
| Disabled (buttons and fields) | `disabled` background and `subtle` text; the `ghost` button, only `ghost` text |

- Field text is 16px on mobile (smaller makes iOS zoom) and 13px from `sm` up.
- Every button that has only an icon has a `label`.
- Keyboard focus: green `brand` ring everywhere; fields use their own gray ring.
- Buttons that submit a form carry `[loading]="myForm().submitting()"`.

### Colors

All colors are in `projects/angular-ui/styles/theme.css` and are named by their use. Components never use Tailwind colors (`zinc-200`, `white`) or hex values: `npm test` checks this with `scripts/check-colors.mjs`.

| Use | Names |
|---|---|
| Text | `ink`, `body`, `muted`, `subtle`, `faint`, `ghost` |
| Backgrounds | `surface`, `surface-subtle`, `surface-muted`, `surface-strong` |
| Borders | `line-subtle`, `line`, `line-strong`, `line-hover`, `line-focus` |
| Primary action | `primary`, `primary-hover`, `on-primary` |
| Dark areas | `inverse`, `on-inverse`, `on-inverse-muted` |
| Controls | `fill`, `disabled`, `control`, `control-hover`, `control-strong` |
| Brand and layers | `brand`, `focus-ring`, `overlay`, `shade`, `avatar` |
| States | `danger`, `success`, `warning`, `info`, with `-ink`, `-soft` and `-line` |
| Charts | `chart-1` to `chart-4`: blue, light blue, dark blue, navy |

For another brand, just redefine the variables, across the whole app or in a container:

```css
:root {
  --color-primary: #1d4ed8;
  --color-primary-hover: #1e40af;
  --color-brand: #1d4ed8;
}
```

### Dark mode

- The `.dark` class, on `<html>` or on any container, switches every color to its dark value. The dark values live in the `.dark` block of `theme.css`, with the same names as the light ones.
- The `.dark` block redefines every color, not only the base ones: a color that points to another (`primary` → `ink`) is resolved where it is declared, so a container with `.dark` would keep the light value.
- Components do not use `dark:`: if something looks wrong in dark mode, fix the color in `theme.css` or use a better-suited name. `dark:` stays available for apps (`@custom-variant dark` in `angular-ui.css`).
- The app decides when to turn it on (a button, `prefers-color-scheme`, a saved preference).
- The dark palette follows shadcn's: `neutral` grays, `page` at `#0a0a0a` with `surface` (cards, menus, dialogs) one step lighter, translucent white borders, a light gray `primary` and translucent tints for `-soft` and `-line`.
- `page` is the page background (`body`); `surface` is for anything that sits on it. They are the same in light mode.
- `thumb` is the switch knob: light when off and `on-primary` when on.
- In Storybook, the "Theme" selector in the toolbar switches between light and dark, and "Color" applies example themes (blue, green, rose, orange, violet) defined in `.storybook/themes.css`. They only change `primary`, `primary-hover`, `on-primary` and `brand`.

## 7. Commands

| Command | What it does |
|---|---|
| `npm run build` | Builds the components and assembles the CLI with its catalog in `dist/cli` |
| `npm run storybook` | Storybook on port 6006 |
| `npm run build-storybook` | Static Storybook in `storybook-static` |
| `npm test` | Checks the colors and runs the CLI and component tests |

- Structure: components in `projects/angular-ui/src/lib`, styles in `projects/angular-ui/styles`, CLI in `cli/`, Storybook pages in `docs` and logos in `public/brand`.
- SemVer versions in `cli/package.json`. Publishing is done by creating a GitHub release.
- The component tests also run in the project of whoever copies them with `--with-tests`: they do not depend on anything in the repository.

## 8. Git and secrets

- Conventional Commits (`feat:`, `fix:`, `docs:`…).
- Commit and push only when asked.
- Never commit secrets or `.env` files.
