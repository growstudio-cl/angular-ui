# @growstudio/angular-ui

Angular 22 components built with Tailwind CSS 4 that are **copied into your project**. It is not a dependency: the code lives in your folder and you can change it however you like.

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

Each component goes to `src/app/ui/<name>/`, together with everything it needs. Use it like any of your own components:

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
| `list` | Lists the components and marks the ones you already have |
| `diff` | Shows which files you changed compared to the catalog |

If a file already exists and you modified it, `add` leaves it alone. Use `--overwrite` to replace it.

## Language

Component texts (table buttons, screen reader announcements, error messages, dates and numbers) come in Spanish and English. The language is chosen like this:

1. `provideUiLocale('en')` in the app config.
2. If nothing is configured, the `lang` attribute of `<html>`.
3. If there is no `lang`, Spanish.

```ts
import { provideUiLocale } from './ui/i18n/messages';

export const appConfig: ApplicationConfig = {
  providers: [provideUiLocale('en')],
};
```

To change some texts, pass them as the second argument: `provideUiLocale('en', { loading: 'One moment...' })`. For another language, add a dictionary to `ui/i18n/messages.ts`, which is now yours. Each component's inputs (`placeholder`, `emptyText`…) still take precedence.

## Colors

They live in `src/app/ui/styles/theme.css` and are named by their use: `bg-primary`, `text-subtle`, `border-line`. Change them there to match your brand. Dark mode works by adding the `dark` class to `<html>`.

The fonts are Figtree and DM Sans (`@fontsource-variable/figtree` and `@fontsource-variable/dm-sans`). If you don't install them, system fonts are used.

## License

MIT © Grow Studio SpA
