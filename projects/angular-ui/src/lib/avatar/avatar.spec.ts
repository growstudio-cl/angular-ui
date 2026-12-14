import { TestBed } from '@angular/core/testing';

import { UiAlert } from '../alert/alert';
import { UiAvatar } from './avatar';

describe('UiAvatar and UiAlert', () => {
  it('shows initials, and falls back to them when the image fails', async () => {
    const fixture = TestBed.createComponent(UiAvatar);
    fixture.componentRef.setInput('name', 'camila soto rojas');
    fixture.componentRef.setInput('src', 'foto.png');
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector('img')!.dispatchEvent(new Event('error'));
    await fixture.whenStable();

    expect(element.querySelector('img')).toBeNull();
    expect(element.textContent?.trim()).toBe('CS');
    expect(element.getAttribute('aria-label')).toBe('camila soto rojas');
  });

  it('hides a dismissible alert and tells the parent', async () => {
    const fixture = TestBed.createComponent(UiAlert);
    fixture.componentRef.setInput('title', 'Aviso');
    fixture.componentRef.setInput('dismissible', true);
    let dismissed = 0;
    fixture.componentInstance.dismissed.subscribe(() => dismissed++);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector('button')!.click();
    await fixture.whenStable();

    expect(element.className).toBe('hidden');
    expect(element.hasAttribute('title')).toBe(false);
    expect(dismissed).toBe(1);
  });
});
