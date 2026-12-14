import { Component, input } from '@angular/core';

@Component({
  selector: 'ui-avatar-group',
  template: `
    <ng-content />
    @if (extra() > 0) {
      <span class="flex items-center justify-center shrink-0 size-10 font-semibold text-xs text-muted rounded-full bg-fill ring-2 ring-surface">
        +{{ extra() }}
      </span>
    }
  `,
  host: { class: 'flex items-center -space-x-2 [&>ui-avatar]:ring-2 [&>ui-avatar]:ring-surface' },
})
export class UiAvatarGroup {
  readonly extra = input(0);
}
