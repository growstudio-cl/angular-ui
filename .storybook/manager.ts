import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'dark',
    brandTitle: 'Angular UI',
    brandImage: 'brand/angular-ui-logo-white.svg',
    brandTarget: '_self',
    colorPrimary: '#52525b',
    colorSecondary: '#52525b',
    appBg: '#18181b',
    appContentBg: '#18181b',
    appPreviewBg: '#ffffff',
    appBorderColor: '#27272a',
    barBg: '#18181b',
    inputBg: '#27272a',
    inputBorder: '#3f3f46',
    fontBase: "'Figtree', ui-sans-serif, system-ui, sans-serif",
  }),
});
