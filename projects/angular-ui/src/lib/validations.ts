import { email, max, min, minLength, pattern, required, SchemaPath } from '@angular/forms/signals';

const URL_PATTERN = /^https?:\/\/\S+\.\S+$/;

const withMessage = (message?: string) => (message ? { message } : {});

export function requiredField(path: SchemaPath<string>, message?: string) {
  required(path, withMessage(message));
}

export function emailField(path: SchemaPath<string>) {
  required(path);
  email(path);
}

export function passwordField(path: SchemaPath<string>) {
  required(path);
}

export function nameField(path: SchemaPath<string>, min = 2) {
  required(path);
  minLength(path, min);
}

export function acceptedField(path: SchemaPath<boolean>, message?: string) {
  required(path, withMessage(message));
}

export function selectionField(path: SchemaPath<string[]>, message?: string, min = 1) {
  minLength(path, min, withMessage(message));
}

export function urlField(path: SchemaPath<string>, message?: string) {
  pattern(path, URL_PATTERN, withMessage(message));
}

export function numberField(path: SchemaPath<number | null>, limits: { min?: number; max?: number } = {}) {
  required(path);
  if (limits.min !== undefined) min(path, limits.min);
  if (limits.max !== undefined) max(path, limits.max);
}

export function codeField(path: SchemaPath<string>, length = 6) {
  required(path);
  minLength(path, length);
}
