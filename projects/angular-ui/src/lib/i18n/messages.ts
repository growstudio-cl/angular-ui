import { DOCUMENT, inject, InjectionToken, Provider } from '@angular/core';

export interface UiValidationMessages {
  required: string;
  accepted: string;
  email: string;
  url: string;
  pattern: string;
  minLength: (min: number) => string;
  maxLength: (max: number) => string;
  min: (min: number) => string;
  max: (max: number) => string;
  selection: (min: number) => string;
  code: (length: number) => string;
  invalid: string;
}

export interface UiMessages {
  locale: string;
  close: string;
  loading: string;
  notifications: string;
  closeToast: string;
  clearSearch: string;
  showPassword: string;
  hidePassword: string;
  decrease: string;
  increase: string;
  previousMonth: string;
  nextMonth: string;
  weekdays: readonly string[];
  pickDate: string;
  selectOption: string;
  search: string;
  noResults: string;
  commandMenu: string;
  commandFilters: string;
  commandNavigate: string;
  commandOpen: string;
  all: string;
  noOptions: string;
  selectedCount: (count: number) => string;
  breadcrumb: string;
  showHiddenLevels: string;
  mainNavigation: string;
  openSidebar: string;
  openNavigation: string;
  sidebar: string;
  sections: string;
  chartHint: (label: string) => string;
  category: string;
  others: string;
  total: string;
  status: { online: string; busy: string; offline: string };
  file: {
    change: string;
    remove: string;
    drop: string;
    removeFile: (name: string) => string;
    wrongType: (name: string) => string;
    tooLarge: (name: string, maxMb: number) => string;
  };
  table: {
    columns: string;
    selectedRows: (count: number) => string;
    clearSelection: string;
    selectAll: string;
    selectRow: (name: string) => string;
    actions: string;
    rowActions: (name: string) => string;
    empty: string;
    noResultsFor: (query: string) => string;
    perPage: (size: number) => string;
    pageOf: (page: number, total: number) => string;
    previous: string;
    next: string;
  };
  validation: UiValidationMessages;
}

export const UI_MESSAGES_ES: UiMessages = {
  locale: 'es-CL',
  close: 'Cerrar',
  loading: 'Cargando',
  notifications: 'Notificaciones',
  closeToast: 'Cerrar aviso',
  clearSearch: 'Borrar búsqueda',
  showPassword: 'Mostrar contraseña',
  hidePassword: 'Ocultar contraseña',
  decrease: 'Restar',
  increase: 'Sumar',
  previousMonth: 'Mes anterior',
  nextMonth: 'Mes siguiente',
  weekdays: ['lu', 'ma', 'mi', 'ju', 'vi', 'sá', 'do'],
  pickDate: 'Elige una fecha',
  selectOption: 'Selecciona una opción',
  search: 'Buscar...',
  noResults: 'Sin resultados',
  commandMenu: 'Menú de comandos',
  commandFilters: 'Filtros',
  commandNavigate: 'Navegar',
  commandOpen: 'Abrir',
  all: 'Todo',
  noOptions: 'Sin opciones',
  selectedCount: (count) => `${count} seleccionados`,
  breadcrumb: 'Ruta de navegación',
  showHiddenLevels: 'Ver niveles ocultos',
  mainNavigation: 'Principal',
  openSidebar: 'Abrir menú lateral',
  openNavigation: 'Abrir navegación',
  sidebar: 'Menú lateral',
  sections: 'Secciones',
  chartHint: (label) => `${label}. Usa las flechas para recorrer los datos.`,
  category: 'Categoría',
  others: 'Otros',
  total: 'Total',
  status: { online: 'En línea', busy: 'Ocupado', offline: 'Desconectado' },
  file: {
    change: 'Cambiar',
    remove: 'Eliminar',
    drop: 'Arrastra o haz clic para subir',
    removeFile: (name) => `Quitar ${name}`,
    wrongType: (name) => `${name}: tipo de archivo no permitido.`,
    tooLarge: (name, maxMb) => `${name}: supera los ${maxMb} MB.`,
  },
  table: {
    columns: 'Columnas',
    selectedRows: (count) => (count === 1 ? '1 fila seleccionada' : `${count} filas seleccionadas`),
    clearSelection: 'Quitar selección',
    selectAll: 'Seleccionar todas las filas de la página',
    selectRow: (name) => `Seleccionar ${name}`,
    actions: 'Acciones',
    rowActions: (name) => `Acciones de ${name}`,
    empty: 'Todavía no hay datos',
    noResultsFor: (query) => `Sin resultados para "${query}"`,
    perPage: (size) => `${size} por página`,
    pageOf: (page, total) => `Página ${page} de ${total}`,
    previous: 'Anterior',
    next: 'Siguiente',
  },
  validation: {
    required: 'Completa este campo.',
    accepted: 'Debes aceptar para continuar.',
    email: 'Ese correo no parece válido.',
    url: 'Escribe una dirección que empiece con https://.',
    pattern: 'Revisa el formato.',
    minLength: (min) => `Escribe al menos ${min} caracteres.`,
    maxLength: (max) => `Escribe como máximo ${max} caracteres.`,
    min: (min) => `El mínimo es ${min}.`,
    max: (max) => `El máximo es ${max}.`,
    selection: (min) => (min === 1 ? 'Elige al menos una opción.' : `Elige al menos ${min} opciones.`),
    code: (length) => `El código tiene ${length} caracteres.`,
    invalid: 'Revisa este campo.',
  },
};

export const UI_MESSAGES_EN: UiMessages = {
  locale: 'en-US',
  close: 'Close',
  loading: 'Loading',
  notifications: 'Notifications',
  closeToast: 'Close notification',
  clearSearch: 'Clear search',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  decrease: 'Decrease',
  increase: 'Increase',
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
  pickDate: 'Pick a date',
  selectOption: 'Select an option',
  search: 'Search...',
  noResults: 'No results',
  commandMenu: 'Command menu',
  commandFilters: 'Filters',
  commandNavigate: 'Navigate',
  commandOpen: 'Open',
  all: 'All',
  noOptions: 'No options',
  selectedCount: (count) => `${count} selected`,
  breadcrumb: 'Breadcrumb',
  showHiddenLevels: 'Show hidden levels',
  mainNavigation: 'Main',
  openSidebar: 'Open sidebar',
  openNavigation: 'Open navigation',
  sidebar: 'Sidebar',
  sections: 'Sections',
  chartHint: (label) => `${label}. Use the arrow keys to move through the data.`,
  category: 'Category',
  others: 'Others',
  total: 'Total',
  status: { online: 'Online', busy: 'Busy', offline: 'Offline' },
  file: {
    change: 'Change',
    remove: 'Remove',
    drop: 'Drag or click to upload',
    removeFile: (name) => `Remove ${name}`,
    wrongType: (name) => `${name}: file type not allowed.`,
    tooLarge: (name, maxMb) => `${name}: larger than ${maxMb} MB.`,
  },
  table: {
    columns: 'Columns',
    selectedRows: (count) => (count === 1 ? '1 row selected' : `${count} rows selected`),
    clearSelection: 'Clear selection',
    selectAll: 'Select all rows on this page',
    selectRow: (name) => `Select ${name}`,
    actions: 'Actions',
    rowActions: (name) => `Actions for ${name}`,
    empty: 'No data yet',
    noResultsFor: (query) => `No results for "${query}"`,
    perPage: (size) => `${size} per page`,
    pageOf: (page, total) => `Page ${page} of ${total}`,
    previous: 'Previous',
    next: 'Next',
  },
  validation: {
    required: 'This field is required.',
    accepted: 'You must accept to continue.',
    email: 'This email does not look valid.',
    url: 'Enter an address that starts with https://.',
    pattern: 'Check the format.',
    minLength: (min) => `Enter at least ${min} characters.`,
    maxLength: (max) => `Enter at most ${max} characters.`,
    min: (min) => `The minimum is ${min}.`,
    max: (max) => `The maximum is ${max}.`,
    selection: (min) => (min === 1 ? 'Choose at least one option.' : `Choose at least ${min} options.`),
    code: (length) => `The code has ${length} characters.`,
    invalid: 'Check this field.',
  },
};

const BUILT_IN: Record<string, UiMessages> = { es: UI_MESSAGES_ES, en: UI_MESSAGES_EN };

export function uiMessagesFor(lang: string | null | undefined): UiMessages {
  const language = (lang ?? '').toLowerCase().split('-')[0];
  const messages = BUILT_IN[language];
  if (!messages) return UI_MESSAGES_ES;
  return lang!.includes('-') ? { ...messages, locale: lang! } : messages;
}

export const UI_MESSAGES = new InjectionToken<UiMessages>('UI_MESSAGES', {
  providedIn: 'root',
  factory: () => uiMessagesFor(inject(DOCUMENT).documentElement?.getAttribute('lang')),
});

export function provideUiLocale(locale: string | UiMessages, overrides: Partial<UiMessages> = {}): Provider {
  const base = typeof locale === 'string' ? uiMessagesFor(locale) : locale;
  return { provide: UI_MESSAGES, useValue: { ...base, ...overrides } };
}

export type UiErrorContext = 'field' | 'check' | 'list' | 'code';

interface ErrorLike {
  kind: string;
  message?: string;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: RegExp;
}

export function validationText(error: ErrorLike | undefined, messages: UiMessages, context: UiErrorContext = 'field'): string {
  if (!error) return '';
  if (error.message) return error.message;
  const text = messages.validation;
  switch (error.kind) {
    case 'required':
      return context === 'check' ? text.accepted : context === 'list' ? text.selection(1) : text.required;
    case 'email':
      return text.email;
    case 'minLength':
      if (context === 'list') return text.selection(error.minLength ?? 1);
      if (context === 'code') return text.code(error.minLength ?? 0);
      return text.minLength(error.minLength ?? 0);
    case 'maxLength':
      return text.maxLength(error.maxLength ?? 0);
    case 'min':
      return text.min(error.min ?? 0);
    case 'max':
      return text.max(error.max ?? 0);
    case 'pattern':
      return error.pattern?.source.startsWith('^https?') ? text.url : text.pattern;
    default:
      return text.invalid;
  }
}
