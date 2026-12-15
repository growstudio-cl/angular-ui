import addonDocs from '@storybook/addon-docs';
import { type Decorator, definePreview } from '@storybook/angular-vite';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';

import { provideUiLocale } from '../projects/angular-ui/src/lib/i18n/messages';

const withLocale: Decorator = (storyFn, context) => {
  const story = storyFn();
  const locale = (context.globals['locale'] as string | undefined) ?? 'en';
  return {
    ...story,
    moduleMetadata: {
      ...story.moduleMetadata,
      providers: [...(story.moduleMetadata?.providers ?? []), provideUiLocale(locale)],
    },
  };
};

const COLOR_THEMES = [
  { value: 'neutral', title: 'Neutral' },
  { value: 'blue', title: 'Blue' },
  { value: 'green', title: 'Green' },
  { value: 'rose', title: 'Rose' },
  { value: 'orange', title: 'Orange' },
  { value: 'violet', title: 'Violet' },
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
      description: 'Light or dark mode for the components',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
      },
    },
    color: {
      description: 'Example primary color',
      toolbar: {
        title: 'Color',
        icon: 'paintbrush',
        dynamicTitle: true,
        items: COLOR_THEMES,
      },
    },
    locale: {
      description: 'Language of the component texts',
      toolbar: {
        title: 'Language',
        icon: 'globe',
        dynamicTitle: true,
        items: [
          { value: 'en', title: 'English' },
          { value: 'es', title: 'Español' },
        ],
      },
    },
  },
  initialGlobals: { locale: 'en', theme: 'light', color: 'neutral' },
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
