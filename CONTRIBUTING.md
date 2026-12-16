# Contributing to Angular UI

Thanks for helping. Bug reports, component ideas, docs fixes and pull requests are all welcome.

## Before you start

- For a bug or an idea, open an [issue](https://github.com/growstudio-cl/angular-ui/issues/new/choose) first. It is the fastest way to agree on the change before you write code.
- Small fixes (typos, docs, an obvious bug) can go straight to a pull request.

## Set up the project

You need Node 20.12 or later.

```bash
git clone https://github.com/growstudio-cl/angular-ui.git
cd angular-ui
npm install
npm run storybook
```

Storybook opens at http://localhost:6006 with every component.

## Where things live

| Path | What it is |
|---|---|
| `projects/angular-ui/src/lib` | Source code of the components |
| `cli` | The `@growstudio/angular-ui` CLI (`init`, `add`, `list`, `diff`) |
| `scripts/build-registry.mjs` | Builds the catalog the CLI copies from |
| `.storybook` and `docs` | Storybook setup and docs pages |

## Making a change

1. Create a branch from `main`.
2. Keep components standalone, with signals and signal forms, and no zone.js.
3. Use the color names from `theme.css` (`bg-primary`, `text-subtle`, `border-line`) instead of raw Tailwind colors.
4. Add or update the story and the tests of the component you touch.
5. Run the checks:

```bash
npm test
```

## Pull requests

- Use [Conventional Commits](https://www.conventionalcommits.org) for the title: `feat:`, `fix:`, `docs:`…
- Explain what changes and why, with a screenshot if it changes how a component looks.
- One topic per pull request keeps the review short.

## License

By contributing, you agree that your contributions are licensed under the [MIT license](LICENSE).
