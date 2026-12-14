import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  contentChildren,
  Directive,
  ElementRef,
  inject,
  input,
  linkedSignal,
  model,
  TemplateRef,
} from '@angular/core';

export type UiAccordionVariant = 'line' | 'card';

let nextId = 0;

@Directive({
  selector: 'ng-template[uiAccordionItem]',
})
export class UiAccordionItem {
  readonly value = input.required<string>({ alias: 'uiAccordionItem' });
  readonly label = input.required<string>();
  readonly description = input('');
  readonly disabled = input(false);
  readonly template = inject(TemplateRef);
}

@Component({
  selector: 'ui-accordion',
  imports: [NgTemplateOutlet],
  templateUrl: './accordion.html',
  host: { class: 'block' },
})
export class UiAccordion {
  readonly value = model<readonly string[]>([]);
  readonly variant = input<UiAccordionVariant>('line');
  readonly multiple = input(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly id = `ui-accordion-${nextId++}`;
  protected readonly items = contentChildren(UiAccordionItem);
  protected readonly opened = linkedSignal<readonly string[], ReadonlySet<string>>({
    source: this.value,
    computation: (open, previous) => new Set([...(previous?.value ?? []), ...open]),
  });

  protected isOpen(item: UiAccordionItem): boolean {
    return this.value().includes(item.value());
  }

  protected toggle(item: UiAccordionItem): void {
    const key = item.value();
    if (this.isOpen(item)) this.value.update((open) => open.filter((value) => value !== key));
    else this.value.update((open) => (this.multiple() ? [...open, key] : [key]));
  }

  protected onKeydown(event: KeyboardEvent): void {
    const triggers = [...this.host.nativeElement.querySelectorAll<HTMLButtonElement>(`[data-trigger="${this.id}"]:not(:disabled)`)];
    const current = triggers.indexOf(event.target as HTMLButtonElement);
    if (current < 0) return;

    const targets: Record<string, number> = {
      ArrowDown: (current + 1) % triggers.length,
      ArrowUp: (current - 1 + triggers.length) % triggers.length,
      Home: 0,
      End: triggers.length - 1,
    };
    const target = triggers[targets[event.key]];
    if (!target) return;

    event.preventDefault();
    target.focus();
  }
}
