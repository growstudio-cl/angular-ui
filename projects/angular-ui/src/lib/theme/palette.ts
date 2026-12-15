export interface ColorToken {
  name: string;
  value: string;
}

export interface ColorGroup {
  title: string;
  use: string;
  names: readonly string[];
}

export const COLOR_GROUPS: readonly ColorGroup[] = [
  { title: 'Texto', use: 'text-', names: ['ink', 'body', 'muted', 'subtle', 'faint', 'ghost'] },
  { title: 'Fondos', use: 'bg-', names: ['page', 'surface', 'surface-subtle', 'surface-muted', 'surface-strong'] },
  { title: 'Bordes', use: 'border-', names: ['line-subtle', 'line', 'line-strong', 'line-hover', 'line-focus'] },
  { title: 'Acción principal', use: 'bg- / text-', names: ['primary', 'primary-hover', 'on-primary'] },
  { title: 'Mensajes', use: 'bg- / text-', names: ['bubble', 'on-bubble'] },
  { title: 'Zonas oscuras', use: 'bg- / text-', names: ['inverse', 'on-inverse', 'on-inverse-muted'] },
  { title: 'Controles', use: 'bg-', names: ['fill', 'disabled', 'control', 'control-hover', 'control-strong', 'thumb'] },
  { title: 'Marca y capas', use: 'bg- / ring- / outline-', names: ['brand', 'focus-ring', 'overlay', 'shade', 'avatar'] },
  {
    title: 'Errores',
    use: 'bg- / text- / border-',
    names: ['danger', 'danger-hover', 'danger-ink', 'danger-soft', 'danger-soft-hover', 'danger-line', 'danger-ring', 'on-danger'],
  },
  { title: 'Éxito', use: 'bg- / text- / border-', names: ['success', 'success-ink', 'success-soft', 'success-line'] },
  { title: 'Advertencias', use: 'bg- / text- / border-', names: ['warning', 'warning-ink', 'warning-soft', 'warning-line'] },
  { title: 'Información', use: 'bg- / text- / border-', names: ['info-ink', 'info-soft', 'info-line'] },
  { title: 'Gráficos', use: 'bg-', names: ['chart-1', 'chart-2', 'chart-3', 'chart-4'] },
];

export type ColorScheme = 'light' | 'dark';

export function readColors(css: string, scheme: ColorScheme = 'light'): ColorToken[] {
  const [light, dark = ''] = css.split(/\.dark\s*\{/);
  const block = scheme === 'light' ? light : dark;
  return [...block.matchAll(/--color-([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => ({
    name,
    value: value.trim().replace(/^var\(--color-(.+)\)$/, '$1'),
  }));
}
