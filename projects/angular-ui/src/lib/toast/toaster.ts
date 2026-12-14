import { Component, inject } from '@angular/core';

import { UiButton, UiButtonVariant } from '../button/button';
import { UI_MESSAGES } from '../i18n/messages';
import { UiSpinner } from '../spinner/spinner';
import { Toast, ToastAction, ToastResultTone, ToastService } from './toast.service';

const ICONS: Record<ToastResultTone, string> = {
  success: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM8.5 12.5l2.5 2.5 4.5-5',
  error: 'M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 16v-4M12 8h.01',
};

interface ToastStyle {
  box: string;
  title: string;
  description: string;
  close: string;
  actions: [UiButtonVariant, UiButtonVariant];
}

const NEUTRAL: ToastStyle = {
  box: 'border-line bg-surface',
  title: 'text-ink',
  description: 'text-subtle',
  close: 'text-faint hover:text-ink hover:bg-surface-strong',
  actions: ['primary', 'ghost'],
};

const ERROR: ToastStyle = {
  box: 'border-danger-line bg-danger-soft',
  title: 'text-danger-ink',
  description: 'text-danger-ink',
  close: 'text-danger-ink hover:bg-danger-soft-hover',
  actions: ['destructive', 'outline'],
};

@Component({
  selector: 'ui-toaster',
  imports: [UiButton, UiSpinner],
  templateUrl: './toaster.html',
  styleUrl: './toaster.css',
})
export class UiToaster {
  protected readonly t = inject(UI_MESSAGES);
  protected readonly service = inject(ToastService);
  protected readonly icons = ICONS;

  protected style(toast: Toast): ToastStyle {
    return toast.tone === 'error' ? ERROR : NEUTRAL;
  }

  protected runAction(toast: Toast, action: ToastAction): void {
    action.run?.();
    this.service.dismiss(toast.id);
  }
}
