import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UiAccordion, UiAccordionItem } from './accordion';

const meta: Meta = {
  title: 'Components/Accordion',
  decorators: [moduleMetadata({ imports: [UiAccordion, UiAccordionItem] })],
};
export default meta;

const story = (attributes: string, value: string[]): StoryObj => ({
  render: () => ({
    props: { value },
    template: `
      <ui-accordion class="w-[480px]" ${attributes} [value]="value">
        <ng-template uiAccordionItem="shipping" label="How long does shipping take?">
          We ship within 2 business days. Remote areas can take up to 5 days.
        </ng-template>
        <ng-template uiAccordionItem="payment" label="Which payment methods do you accept?">
          Credit cards, debit cards and bank transfers.
        </ng-template>
        <ng-template uiAccordionItem="returns" label="Can I return a product?">
          Yes, within 30 days of delivery. It must be unused and keep its tag.
        </ng-template>
        <ng-template uiAccordionItem="billing" label="Billing" [disabled]="true">Not available.</ng-template>
      </ui-accordion>
    `,
  }),
});

export const Lines = story('', ['shipping']);
export const Cards = story('variant="card"', ['shipping']);
export const MultipleOpen = story('[multiple]="true"', ['shipping', 'payment']);

export const WithDescription: StoryObj = {
  render: () => ({
    template: `
      <ui-accordion class="w-[480px]" variant="card">
        <ng-template uiAccordionItem="store" label="Store details" description="Name, address and opening hours">
          They show up in your public catalog.
        </ng-template>
        <ng-template uiAccordionItem="alerts" label="Notifications" description="Emails and alerts">
          Choose what you want us to tell you about.
        </ng-template>
      </ui-accordion>
    `,
  }),
};
