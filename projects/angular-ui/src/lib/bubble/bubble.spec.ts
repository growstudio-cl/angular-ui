import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { UI_BUBBLE, UiBubble } from './bubble';

@Component({
  imports: [UI_BUBBLE],
  template: `
    <ui-bubble-group>
      <ui-bubble align="end">Hola</ui-bubble>
      <ui-bubble align="end">¿Llegó mi pedido?</ui-bubble>
    </ui-bubble-group>
    <button uiBubble variant="muted">Ver estado</button>
    <ui-bubble variant="secondary">
      Ya va en camino.
      <ui-bubble-reactions label="Reacciones: pulgar arriba"><span>👍</span></ui-bubble-reactions>
    </ui-bubble>
  `,
})
class Conversation {}

describe('UiBubble', () => {
  it('applies the variant and alignment', async () => {
    const fixture = TestBed.createComponent(UiBubble);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.className).toContain('bg-bubble');
    expect(element.className).toContain('max-w-[80%]');
    expect(element.className).not.toContain('ml-auto');

    fixture.componentRef.setInput('variant', 'destructive');
    fixture.componentRef.setInput('align', 'end');
    await fixture.whenStable();

    expect(element.className).toContain('text-danger-ink');
    expect(element.className).toContain('ml-auto');
  });

  it('lets the ghost variant span the full row without a frame', async () => {
    const fixture = TestBed.createComponent(UiBubble);
    fixture.componentRef.setInput('variant', 'ghost');
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.className).toContain('w-full');
    expect(element.className).not.toContain('px-3.5');
    expect(element.className).not.toContain('max-w-[80%]');
  });

  it('squares the inner corners of grouped bubbles on their side', async () => {
    const fixture = TestBed.createComponent(Conversation);
    await fixture.whenStable();
    const grouped = fixture.nativeElement.querySelector('ui-bubble-group ui-bubble') as HTMLElement;
    const alone = fixture.nativeElement.querySelector('ui-bubble[variant="secondary"]') as HTMLElement;

    expect(grouped.className).toContain('[&:not(:last-child)]:rounded-ee-md');
    expect(alone.className).not.toContain('rounded-ss-md');
  });

  it('makes links and buttons clickable bubbles', async () => {
    const fixture = TestBed.createComponent(Conversation);
    await fixture.whenStable();
    const button = fixture.nativeElement.querySelector('button[uiBubble]') as HTMLElement;

    expect(button.className).toContain('cursor-pointer');
    expect(button.className).toContain('bg-surface-muted');
  });

  it('describes the reactions as one image when they have a label', async () => {
    const fixture = TestBed.createComponent(Conversation);
    await fixture.whenStable();
    const reactions = fixture.nativeElement.querySelector('ui-bubble-reactions') as HTMLElement;

    expect(reactions.getAttribute('role')).toBe('img');
    expect(reactions.getAttribute('aria-label')).toBe('Reacciones: pulgar arriba');
    expect(reactions.dataset['side']).toBe('bottom');
    expect(reactions.className).toContain('top-full');
  });
});
