import addonDocs from '@storybook/addon-docs';
import { type Decorator, definePreview } from '@storybook/angular-vite';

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

export default definePreview({
  addons: [addonDocs()],
  decorators: [withLocale],
  globalTypes: {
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
  initialGlobals: { locale: 'es' },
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
