import { Component, computed, effect, ElementRef, inject, input, model, output, signal, viewChild } from '@angular/core';
import { FormValueControl, ValidationError } from '@angular/forms/signals';

import { UiButton } from '../button/button';
import { LABEL_CLASSES } from '../field-classes';
import { UiFieldError } from '../field-error/field-error';
import { UI_MESSAGES, validationText } from '../i18n/messages';

export type UiFileUploadVariant = 'dropzone' | 'avatar';

interface Preview {
  file: File;
  url: string;
  size: string;
}

let nextId = 0;

function matches(file: File, accept: string): boolean {
  const rules = accept.split(',').map((rule) => rule.trim().toLowerCase()).filter(Boolean);
  if (!rules.length) return true;

  return rules.some((rule) => {
    if (rule.startsWith('.')) return file.name.toLowerCase().endsWith(rule);
    if (rule.endsWith('/*')) return file.type.startsWith(rule.slice(0, -1));
    return file.type === rule;
  });
}

function formatSize(bytes: number): string {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

@Component({
  selector: 'ui-file-upload',
  imports: [UiButton, UiFieldError],
  templateUrl: './file-upload.html',
  host: { class: 'block' },
})
export class UiFileUpload implements FormValueControl<File[]> {
  protected readonly t = inject(UI_MESSAGES);
  readonly value = model<File[]>([]);
  readonly touched = input(false);
  readonly invalid = input(false);
  readonly disabled = input(false);
  readonly name = input('');
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly touch = output<void>();

  readonly label = input.required<string>();
  readonly hint = input('');
  readonly accept = input('');
  readonly multiple = input(false);
  readonly maxSizeMb = input(5);
  readonly variant = input<UiFileUploadVariant>('dropzone');
  readonly fallback = input('');

  private readonly picker = viewChild.required<ElementRef<HTMLInputElement>>('picker');

  protected readonly labelClasses = LABEL_CLASSES;
  protected readonly id = `ui-file-${nextId++}`;
  protected readonly dragging = signal(false);
  protected readonly rejection = signal('');
  protected readonly previews = signal<Preview[]>([]);
  protected readonly errorMessage = computed(
    () => this.rejection() || (this.touched() && this.invalid() ? validationText(this.errors()[0], this.t) : ''),
  );

  constructor() {
    effect((onCleanup) => {
      const previews = this.value().map((file) => ({
        file,
        url: file.type.startsWith('image/') ? (URL.createObjectURL?.(file) ?? '') : '',
        size: formatSize(file.size),
      }));

      this.previews.set(previews);
      onCleanup(() => previews.forEach((preview) => preview.url && URL.revokeObjectURL?.(preview.url)));
    });
  }

  protected browse(): void {
    this.picker().nativeElement.click();
  }

  protected onSelect(input: HTMLInputElement): void {
    this.add(Array.from(input.files ?? []));
    input.value = '';
  }

  protected onDragOver(event: DragEvent): void {
    event.preventDefault();
    if (!this.disabled()) this.dragging.set(true);
  }

  protected onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragging.set(false);
    if (!this.disabled()) this.add(Array.from(event.dataTransfer?.files ?? []));
  }

  protected remove(file: File): void {
    this.rejection.set('');
    this.value.set(this.value().filter((item) => item !== file));
    this.touch.emit();
  }

  private add(files: File[]): void {
    if (!files.length) return;

    const limit = this.maxSizeMb() * 1024 * 1024;
    const wrongType = files.find((file) => !matches(file, this.accept()));
    const tooBig = files.find((file) => file.size > limit);
    const valid = files.filter((file) => matches(file, this.accept()) && file.size <= limit);

    this.rejection.set(
      wrongType ? this.t.file.wrongType(wrongType.name) : tooBig ? this.t.file.tooLarge(tooBig.name, this.maxSizeMb()) : '',
    );

    if (valid.length) {
      this.value.set(this.multiple() ? [...this.value(), ...valid] : valid.slice(0, 1));
    }
    this.touch.emit();
  }
}
