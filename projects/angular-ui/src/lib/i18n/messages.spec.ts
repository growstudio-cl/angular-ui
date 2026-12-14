import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { formatShort } from '../calendar/dates';
import { numberFormat } from '../chart/scale';
import { UiSpinner } from '../spinner/spinner';
import { provideUiLocale, UI_MESSAGES, UI_MESSAGES_EN, UI_MESSAGES_ES, uiMessagesFor, validationText } from './messages';

describe('UI messages', () => {
  afterEach(() => TestBed.inject(DOCUMENT).documentElement.removeAttribute('lang'));

  it('picks the language from a locale and falls back to Spanish', () => {
    expect(uiMessagesFor('en')).toBe(UI_MESSAGES_EN);
    expect(uiMessagesFor('en-GB').locale).toBe('en-GB');
    expect(uiMessagesFor('es-MX').close).toBe('Cerrar');
    expect(uiMessagesFor('pt-BR')).toBe(UI_MESSAGES_ES);
    expect(uiMessagesFor('')).toBe(UI_MESSAGES_ES);
  });

  it('reads the lang attribute of the page when nothing is provided', () => {
    TestBed.inject(DOCUMENT).documentElement.setAttribute('lang', 'en');

    expect(TestBed.inject(UI_MESSAGES).close).toBe('Close');
  });

  it('uses the provided locale and custom texts in the components', async () => {
    TestBed.configureTestingModule({ providers: [provideUiLocale('en', { loading: 'Please wait' })] });
    const fixture = TestBed.createComponent(UiSpinner);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).getAttribute('aria-label')).toBe('Please wait');
    expect(TestBed.inject(UI_MESSAGES).close).toBe('Close');
  });

  it('turns validation errors into text, keeping custom messages', () => {
    expect(validationText({ kind: 'required' }, UI_MESSAGES_EN)).toBe('This field is required.');
    expect(validationText({ kind: 'required' }, UI_MESSAGES_EN, 'check')).toBe('You must accept to continue.');
    expect(validationText({ kind: 'minLength', minLength: 2 }, UI_MESSAGES_ES, 'list')).toBe('Elige al menos 2 opciones.');
    expect(validationText({ kind: 'minLength', minLength: 6 }, UI_MESSAGES_EN, 'code')).toBe('The code has 6 characters.');
    expect(validationText({ kind: 'pattern', pattern: /^https?:\/\/\S+$/ }, UI_MESSAGES_EN)).toContain('https://');
    expect(validationText({ kind: 'required', message: 'Pick one.' }, UI_MESSAGES_EN)).toBe('Pick one.');
    expect(validationText(undefined, UI_MESSAGES_EN)).toBe('');
  });

  it('formats dates and numbers for the locale', () => {
    expect(formatShort('2026-03-05', 'en-US')).toBe('Mar 5, 2026');
    expect(numberFormat('es-CL')(1234.5)).toBe('1.234,5');
    expect(numberFormat('en-US')(1234.5)).toBe('1,234.5');
  });
});
