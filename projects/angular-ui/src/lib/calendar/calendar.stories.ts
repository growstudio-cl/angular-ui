import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiCalendar } from './calendar';
import { addDays, toIso } from './dates';

const today = toIso(new Date());

const meta: Meta = {
  title: 'Formularios/Calendar',
  decorators: [moduleMetadata({ imports: [UiCalendar] })],
};
export default meta;

export const Basico: StoryObj = {
  render: () => ({ props: { today }, template: `<ui-calendar [selected]="today" />` }),
};

export const Rango: StoryObj = {
  render: () => ({
    props: { from: addDays(today, -3), to: addDays(today, 4) },
    template: `<ui-calendar [selected]="from" [rangeEnd]="to" />`,
  }),
};

export const ConLimites: StoryObj = {
  render: () => ({ props: { today, last: addDays(today, 10) }, template: `<ui-calendar [minDate]="today" [maxDate]="last" />` }),
};
