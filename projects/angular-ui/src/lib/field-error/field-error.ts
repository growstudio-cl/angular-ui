import { Component, input } from '@angular/core';

@Component({
  selector: 'ui-field-error',
  template: `
    <svg class="shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4M12 16h.01" />
    </svg>
    {{ message() }}
  `,
  host: { class: 'flex items-center text-[13px] text-danger-ink leading-snug gap-1.5' },
})
export class UiFieldError {
  readonly message = input.required<string>();
}
