import { email, max, min, minLength, pattern, required, SchemaPath } from '@angular/forms/signals';

export const VALIDATION_MESSAGES = {
  required: 'Completa este campo.',
  name: 'Escribe tu nombre.',
  email: 'Escribe tu correo.',
  emailInvalid: 'Ese correo no parece válido.',
  password: 'Escribe tu contraseña.',
  tooShort: (min: number) => `Escribe al menos ${min} caracteres.`,
};

export function requiredField(path: SchemaPath<string>, message = VALIDATION_MESSAGES.required) {
  required(path, { message });
}

export function emailField(path: SchemaPath<string>) {
  requiredField(path, VALIDATION_MESSAGES.email);
  email(path, { message: VALIDATION_MESSAGES.emailInvalid });
}

export function passwordField(path: SchemaPath<string>) {
  requiredField(path, VALIDATION_MESSAGES.password);
}

export function nameField(path: SchemaPath<string>, min = 2) {
  requiredField(path, VALIDATION_MESSAGES.name);
  minLength(path, min, { message: VALIDATION_MESSAGES.tooShort(min) });
}

export function acceptedField(path: SchemaPath<boolean>, message = 'Debes aceptar para continuar.') {
  required(path, { message });
}

export function selectionField(path: SchemaPath<string[]>, message = 'Elige al menos una opción.', min = 1) {
  minLength(path, min, { message });
}

export function urlField(path: SchemaPath<string>, message = 'Escribe una dirección que empiece con https://.') {
  pattern(path, /^https?:\/\/\S+\.\S+$/, { message });
}

export function numberField(path: SchemaPath<number | null>, limits: { min?: number; max?: number } = {}) {
  required(path, { message: VALIDATION_MESSAGES.required });
  if (limits.min !== undefined) min(path, limits.min, { message: `El mínimo es ${limits.min}.` });
  if (limits.max !== undefined) max(path, limits.max, { message: `El máximo es ${limits.max}.` });
}

export function codeField(path: SchemaPath<string>, length = 6) {
  requiredField(path, 'Escribe el código.');
  minLength(path, length, { message: `El código tiene ${length} caracteres.` });
}
