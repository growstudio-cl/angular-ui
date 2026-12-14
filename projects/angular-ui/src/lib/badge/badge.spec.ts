import { TestBed } from '@angular/core/testing';

import { UiBadge } from './badge';

describe('UiBadge', () => {
  it('applies the variant and size, and adds the dot on request', async () => {
    const fixture = TestBed.createComponent(UiBadge);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.className).toContain('bg-primary');
    expect(element.querySelector('span')).toBeNull();

    fixture.componentRef.setInput('variant', 'danger');
    fixture.componentRef.setInput('size', 'sm');
    fixture.componentRef.setInput('dot', true);
    await fixture.whenStable();

    expect(element.className).toContain('text-danger-ink');
    expect(element.className).toContain('h-5');
    expect(element.querySelector('span[aria-hidden="true"]')).not.toBeNull();
  });
});
