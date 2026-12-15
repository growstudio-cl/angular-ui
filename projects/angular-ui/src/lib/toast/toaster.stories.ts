import { Component, inject } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular-vite';

import { UiButton } from '../button/button';
import { ToastService } from './toast.service';
import { UiToaster } from './toaster';

@Component({
  selector: 'app-toaster-demo',
  imports: [UiButton, UiToaster],
  template: `
    <div class="flex flex-wrap items-center justify-center gap-3">
      <ui-button (click)="tones()">Tones</ui-button>
      <ui-button variant="outline" (click)="actions()">With buttons</ui-button>
      <ui-button variant="outline" (click)="titleOnly()">Title only</ui-button>
      <ui-button variant="outline" (click)="withoutIcon()">No icon</ui-button>
      <ui-button variant="outline" (click)="createEvent()">Create event</ui-button>
      <ui-button variant="outline" (click)="failedEvent()">Failing event</ui-button>
    </div>
    <ui-toaster />
  `,
})
class Demo {
  private readonly toast = inject(ToastService);

  tones(): void {
    this.toast.success('Profile updated', 'Your changes are saved.');
    this.toast.error('We could not process the payment', 'Check your card details.');
    this.toast.info('New version available', 'Reload the page to update.');
  }

  actions(): void {
    this.toast.info('Emma invited you', 'To the Design team.', {
      actions: [{ label: 'Accept' }, { label: 'Decline' }],
    });
    this.toast.success('Photo deleted', undefined, { actions: [{ label: 'Undo' }] });
    this.toast.error('The photo was not uploaded', 'Check your connection.', {
      actions: [{ label: 'Retry' }, { label: 'Cancel' }],
    });
  }

  titleOnly(): void {
    this.toast.success('Changes saved');
    this.toast.success('Added to cart', undefined, { actions: [{ label: 'View' }] });
  }

  withoutIcon(): void {
    this.toast.info('Link copied', undefined, { icon: false });
    this.toast.info('Meeting scheduled', 'Thursday at 10:00 AM.', { icon: false });
    this.toast.info('Invoice available', 'November, No. 1024.', { icon: false, actions: [{ label: 'Download' }] });
  }

  createEvent(): void {
    this.toast.promise(this.wait(3000), {
      loading: 'Creating event...',
      success: 'Event created',
      error: 'The event could not be created',
    });
  }

  failedEvent(): void {
    this.toast.promise(this.wait(3000, true), {
      loading: 'Creating event...',
      success: 'Event created',
      error: 'The event could not be created',
    });
  }

  private wait(ms: number, fail = false): Promise<void> {
    return new Promise((resolve, reject) => setTimeout(() => (fail ? reject(new Error()) : resolve()), ms));
  }
}

const meta: Meta<Demo> = { title: 'Components/Toast', component: Demo };
export default meta;

const open = (label: string): StoryObj<Demo> => ({
  play: async ({ canvasElement }) => {
    const buttons = [...canvasElement.querySelectorAll('button')];
    buttons.find((button) => button.textContent?.trim() === label)?.click();
  },
});

export const Buttons: StoryObj<Demo> = {};
export const Tones = open('Tones');
export const WithButtons = open('With buttons');
export const TitleOnly = open('Title only');
export const NoIcon = open('No icon');
export const Loading = open('Create event');
export const FailedLoading = open('Failing event');
