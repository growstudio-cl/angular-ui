import addonDocs from '@storybook/addon-docs';
import { definePreview } from '@storybook/angular-vite';

export default definePreview({
  addons: [addonDocs()],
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
