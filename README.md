<p align="center">
  <img src="public/brand/banner.webp" alt="Angular UI: Angular components with Tailwind CSS 4" width="100%">
</p>

<h1 align="center">@growstudio/angular-ui</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/@growstudio/angular-ui"><img alt="npm" src="https://img.shields.io/npm/v/@growstudio/angular-ui?color=00bc7d"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-fafafa?labelColor=0a0a0a"></a>
  <a href="https://angularui.dev"><img alt="Documentation" src="https://img.shields.io/badge/docs-angularui.dev-fafafa?labelColor=0a0a0a"></a>
</p>

<p align="center"><strong>Signal-based Angular components with Tailwind CSS 4.</strong> Copy them into your project and make them yours.</p>

<p align="center"><a href="https://angularui.dev">Documentation and live demos →</a></p>

## Why Angular UI

- **Yours to change.** No black box: every component is plain Angular code in your repository.
- **Signals and signal forms.** Standalone components, no zone.js, no `NgModule`s.
- **Tailwind CSS 4 theming.** Colors are named by their use (`bg-primary`, `text-subtle`, `border-line`) and live in one file.
- **Dark mode and Spanish / English built in.**

## Getting started

In an Angular project with Tailwind CSS 4:

```bash
npx @growstudio/angular-ui init
```

It creates `angular-ui.json`, copies the colors to `src/app/ui/styles` and imports them in `src/styles.css`. If you already have the styles and changed them, `init` leaves them alone; run `init --overwrite` to replace them with the latest version.

## Adding components

```bash
npx @growstudio/angular-ui add button input dialog
```

Each component goes to `src/app/ui/<name>/`, together with what it needs. Use it like any of your own components:

```ts
import { UiButton } from './ui/button/button';

@Component({
  imports: [UiButton],
  template: `<ui-button>Save</ui-button>`,
})
```

## Commands

| Command | What it does |
|---|---|
| `init` | Sets up the project. `--dir` changes the folder, `--css` the stylesheet and `--overwrite` updates the styles |
| `add <names...>` | Copies components. `--all` copies all of them, `--with-tests` also copies their tests |
| `list` | Shows the components and marks the ones you already have |
| `diff` | Shows which files you changed compared to the catalog |

If a file already exists and you modified it, `add` does not touch it. To replace it, use `--overwrite`.

## Language

The component texts (table buttons, screen reader announcements, error messages, dates and numbers) come in Spanish and English. The language is chosen like this:

1. `provideUiLocale('en')` in the app configuration.
2. If nothing is configured, the `lang` attribute of `<html>`.
3. If there is no `lang`, Spanish.

```ts
import { provideUiLocale } from './ui/i18n/messages';

export const appConfig: ApplicationConfig = {
  providers: [provideUiLocale('en')],
};
```

To change some texts, pass them as the second argument: `provideUiLocale('es', { loading: 'One moment...' })`. For another language, add a dictionary in `ui/i18n/messages.ts`, which is yours now. The `input`s of each component (`placeholder`, `emptyText`…) still take priority.

## Colors

They live in `src/app/ui/styles/theme.css` and are named by their use: `bg-primary`, `text-subtle`, `border-line`. Change them there to adapt the components to your brand.

### Dark mode

Add the `dark` class to `<html>` (or to any container) and every component switches to its dark colors. Your app decides when: a toggle button, the system preference, or both.

```ts
document.documentElement.classList.toggle('dark', window.matchMedia('(prefers-color-scheme: dark)').matches);
```

The dark values are in the `.dark` block of `theme.css`. Your own Tailwind classes can use `dark:` too.

The fonts are Figtree and DM Sans (`@fontsource-variable/figtree` and `@fontsource-variable/dm-sans`). If you do not install them, the system fonts are used.

## Development

| Command | What it does |
|---|---|
| `npm run storybook` | Storybook at http://localhost:6006 |
| `npm test` | Checks the colors and runs the CLI and component tests |
| `npm run build` | Builds the components and assembles the CLI package in `dist/cli` |

- The component source code is in `projects/angular-ui/src/lib`; the catalog is generated from there with `scripts/build-registry.mjs`.
- To publish a version: bump `version` in `cli/package.json`, push it to `main` and create a `v<version>` release on GitHub. The action publishes to npm with trusted publishing (no tokens) and fails if the version does not match the release.
- The project rules are in [CONTEXT.md](CONTEXT.md).

## Contributing

Issues and pull requests are welcome. Read the [contributing guide](CONTRIBUTING.md) to set up the project, and run `npm test` before opening a pull request.

## License

MIT © Grow Studio SpA
