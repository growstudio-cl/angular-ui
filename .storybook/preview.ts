import addonDocs from '@storybook/addon-docs';
import { type Decorator, definePreview } from '@storybook/angular-vite';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';

import { provideUiLocale } from '../projects/angular-ui/src/lib/i18n/messages';

const withLocale: Decorator = (storyFn, context) => {
  const story = storyFn();
  const locale = (context.globals['locale'] as string | undefined) ?? 'es';
  return {
    ...story,
    moduleMetadata: {
      ...story.moduleMetadata,
      providers: [...(story.moduleMetadata?.providers ?? []), provideUiLocale(locale)],
    },
  };
};

const COLOR_THEMES = [
  { value: 'neutral', title: 'Neutro' },
  { value: 'blue', title: 'Azul' },
  { value: 'green', title: 'Verde' },
  { value: 'rose', title: 'Rosa' },
  { value: 'orange', title: 'Naranja' },
  { value: 'violet', title: 'Violeta' },
];

function applyTheme(globals: Record<string, unknown>) {
  const root = document.documentElement;
  root.classList.toggle('dark', globals['theme'] === 'dark');
  COLOR_THEMES.forEach(({ value }) => root.classList.toggle(`theme-${value}`, globals['color'] === value));
}

const channel = addons.getChannel();
channel.on(SET_GLOBALS, ({ globals }) => applyTheme(globals));
channel.on(GLOBALS_UPDATED, ({ globals }) => applyTheme(globals));

const withTheme: Decorator = (storyFn, context) => {
  applyTheme(context.globals);
  return storyFn();
};

export default definePreview({
  addons: [addonDocs()],
  decorators: [withLocale, withTheme],
  globalTypes: {
    theme: {
      description: 'Modo claro u oscuro de los componentes',
      toolbar: {
        title: 'Tema',
        icon: 'mirror',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Claro', icon: 'sun' },
          { value: 'dark', title: 'Oscuro', icon: 'moon' },
        ],
      },
    },
    color: {
      description: 'Color principal de ejemplo',
      toolbar: {
        title: 'Color',
        icon: 'paintbrush',
        dynamicTitle: true,
        items: COLOR_THEMES,
      },
    },
    locale: {
      description: 'Idioma de los textos de los componentes',
      toolbar: {
        title: 'Idioma',
        icon: 'globe',
        dynamicTitle: true,
        items: [
          { value: 'es', title: 'Español' },
          { value: 'en', title: 'English' },
        ],
      },
    },
  },
  initialGlobals: { locale: 'es', theme: 'light', color: 'neutral' },
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
