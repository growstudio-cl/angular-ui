import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiFieldError } from './field-error';

const meta: Meta = {
  title: 'Components/Field Error',
  decorators: [moduleMetadata({ imports: [UiFieldError] })],
};
export default meta;

export const Basic: StoryObj = {
  render: () => ({ template: `<ui-field-error message="That email does not look valid." />` }),
};
