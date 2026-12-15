import { defineMain } from '@storybook/angular-vite/node';

export default defineMain({
  stories: ['../docs/introduction.mdx', '../docs/**/*.mdx', '../docs/**/*.stories.ts', '../projects/angular-ui/src/**/*.stories.ts'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  staticDirs: ['../public'],
  framework: '@storybook/angular-vite',
  core: { disableTelemetry: true },
  features: { sidebarOnboardingChecklist: false },
});
