import { TestBed } from '@angular/core/testing';

import { UiFileUpload } from './file-upload';

describe('UiFileUpload', () => {
  async function setup() {
    const fixture = TestBed.createComponent(UiFileUpload);
    fixture.componentRef.setInput('label', 'Documentos');
    fixture.componentRef.setInput('accept', '.pdf');
    fixture.componentRef.setInput('maxSizeMb', 1);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const drop = async (...files: File[]) => {
      const event = new Event('drop', { bubbles: true, cancelable: true });
      Object.defineProperty(event, 'dataTransfer', { value: { files } });
      element.querySelector('button')!.dispatchEvent(event);
      await fixture.whenStable();
    };
    return { fixture, element, drop, upload: fixture.componentInstance };
  }

  it('accepts a valid file and removes it', async () => {
    const { fixture, element, drop, upload } = await setup();

    await drop(new File(['hola'], 'contrato.pdf', { type: 'application/pdf' }));
    expect(upload.value().map((file) => file.name)).toEqual(['contrato.pdf']);

    element.querySelector<HTMLButtonElement>('[aria-label="Quitar contrato.pdf"]')!.click();
    await fixture.whenStable();
    expect(upload.value()).toEqual([]);
  });

  it('rejects the wrong type and files that are too big', async () => {
    const { element, drop, upload } = await setup();

    await drop(new File(['x'], 'foto.png', { type: 'image/png' }));
    expect(element.textContent).toContain('tipo de archivo no permitido');

    await drop(new File([new Uint8Array(2 * 1024 * 1024)], 'grande.pdf', { type: 'application/pdf' }));
    expect(element.textContent).toContain('supera los 1 MB');
    expect(upload.value()).toEqual([]);
  });
});
