import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, contentChildren, Directive, ElementRef, inject, input, model, TemplateRef } from '@angular/core';

export type UiTabsVariant = 'line' | 'pill';

let nextId = 0;

@Directive({
  selector: 'ng-template[uiTab]',
})
export class UiTab {
  readonly value = input.required<string>({ alias: 'uiTab' });
  readonly label = input.required<string>();
  readonly disabled = input(false);
  readonly template = inject(TemplateRef);
}

@Component({
  selector: 'ui-tabs',
  imports: [NgTemplateOutlet],
  templateUrl: './tabs.html',
  host: { class: 'block' },
})
export class UiTabs {
  readonly value = model('');
  readonly variant = input<UiTabsVariant>('line');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly id = `ui-tabs-${nextId++}`;
  protected readonly tabs = contentChildren(UiTab);
  protected readonly active = computed(
    () => this.tabs().find((tab) => tab.value() === this.value()) ?? this.tabs().find((tab) => !tab.disabled()),
  );

  protected onKeydown(event: KeyboardEvent): void {
    const enabled = this.tabs().filter((tab) => !tab.disabled());
    const current = enabled.indexOf(this.active()!);
    const targets: Record<string, number> = {
      ArrowRight: (current + 1) % enabled.length,
      ArrowLeft: (current - 1 + enabled.length) % enabled.length,
      Home: 0,
      End: enabled.length - 1,
    };
    const target = enabled[targets[event.key]];
    if (!target) return;

    event.preventDefault();
    this.value.set(target.value());
    this.host.nativeElement.querySelector<HTMLButtonElement>(`#${this.id}-tab-${target.value()}`)?.focus();
  }
}
