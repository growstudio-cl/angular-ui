import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';

import { UI_BUBBLE } from './bubble';

const meta: Meta = {
  title: 'Components/Bubble',
  decorators: [moduleMetadata({ imports: [UI_BUBBLE] })],
};
export default meta;

export const Variants: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-3">
        <ui-bubble>default: your message</ui-bubble>
        <ui-bubble variant="secondary">secondary: the usual reply</ui-bubble>
        <ui-bubble variant="muted">muted: supporting info</ui-bubble>
        <ui-bubble variant="tinted">tinted: a soft primary tint</ui-bubble>
        <ui-bubble variant="outline">outline: secondary content</ui-bubble>
        <ui-bubble variant="ghost">ghost: unframed text, full width</ui-bubble>
        <ui-bubble variant="destructive">destructive: the message could not be sent</ui-bubble>
      </div>
    `,
  }),
};

export const Alignment: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-3">
        <ui-bubble variant="secondary">Hi, how can I help you?</ui-bubble>
        <ui-bubble align="end">I want to change the address of my order.</ui-bubble>
      </div>
    `,
  }),
};

export const Conversation: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-4">
        <ui-bubble-group>
          <ui-bubble variant="secondary">Hi, I am Ana from support.</ui-bubble>
          <ui-bubble variant="secondary">I saw your order #1043 is on hold.</ui-bubble>
          <ui-bubble variant="secondary">Do you want us to ship it to another address?</ui-bubble>
        </ui-bubble-group>
        <ui-bubble-group>
          <ui-bubble align="end">Yes, please.</ui-bubble>
          <ui-bubble align="end">To 1234 Market Street, San Francisco.</ui-bubble>
        </ui-bubble-group>
        <ui-bubble variant="secondary">
          Done, it ships tomorrow.
          <ui-bubble-reactions label="Reactions: thumbs up and heart"><span>👍</span><span>❤️</span></ui-bubble-reactions>
        </ui-bubble>
      </div>
    `,
  }),
};

export const Reactions: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-3">
        <ui-bubble variant="secondary">
          I uploaded the new catalog photos.
          <ui-bubble-reactions label="Reactions: fire, eyes and 2 more"><span>🔥</span><span>👀</span><span class="text-subtle">+2</span></ui-bubble-reactions>
        </ui-bubble>
        <ui-bubble align="end">
          They look amazing!
          <ui-bubble-reactions align="start" label="Reactions: thumbs up"><span>👍</span></ui-bubble-reactions>
        </ui-bubble>
        <ui-bubble variant="secondary">
          Reaction on top.
          <ui-bubble-reactions side="top" label="Reactions: surprised"><span>😮</span></ui-bubble-reactions>
        </ui-bubble>
      </div>
    `,
  }),
};

export const ReactionPosition: StoryObj = {
  args: { variant: 'secondary', bubbleAlign: 'start', side: 'bottom', align: 'end' },
  argTypes: {
    variant: { name: 'variant (bubble)', control: 'select', options: ['default', 'secondary', 'muted', 'tinted', 'outline', 'destructive'] },
    bubbleAlign: { name: 'align (bubble)', control: 'inline-radio', options: ['start', 'end'] },
    side: { name: 'side (reactions)', control: 'inline-radio', options: ['top', 'bottom'] },
    align: { name: 'align (reactions)', control: 'inline-radio', options: ['start', 'end'] },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="w-96">
        <ui-bubble [variant]="variant" [align]="bubbleAlign">
          Change the position with the controls below.
          <ui-bubble-reactions [side]="side" [align]="align" label="Reactions: thumbs up and heart"><span>👍</span><span>❤️</span></ui-bubble-reactions>
        </ui-bubble>
      </div>
    `,
  }),
};

export const LinksAndButtons: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-2">
        <ui-bubble variant="secondary">What can I help you with?</ui-bubble>
        <button uiBubble type="button" variant="outline">Track my order</button>
        <button uiBubble type="button" variant="outline">Change the address</button>
        <a uiBubble variant="outline" href="#">See the FAQ</a>
      </div>
    `,
  }),
};

export const Assistant: StoryObj = {
  render: () => ({
    template: `
      <div class="flex flex-col w-96 gap-3">
        <ui-bubble align="end">How do I add a button?</ui-bubble>
        <ui-bubble variant="ghost">
          <p class="m-0">Copy it into your project with the CLI:</p>
          <pre class="text-xs text-on-inverse mt-2 p-3 rounded-xl overflow-x-auto bg-inverse"><code>npx &#64;growstudio/angular-ui add button</code></pre>
        </ui-bubble>
      </div>
    `,
  }),
};
