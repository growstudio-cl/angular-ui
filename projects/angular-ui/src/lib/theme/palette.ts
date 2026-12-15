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
  { title: 'Text', use: 'text-', names: ['ink', 'body', 'muted', 'subtle', 'faint', 'ghost'] },
  { title: 'Backgrounds', use: 'bg-', names: ['page', 'surface', 'surface-subtle', 'surface-muted', 'surface-strong'] },
  { title: 'Borders', use: 'border-', names: ['line-subtle', 'line', 'line-strong', 'line-hover', 'line-focus'] },
  { title: 'Primary action', use: 'bg- / text-', names: ['primary', 'primary-hover', 'on-primary'] },
  { title: 'Messages', use: 'bg- / text-', names: ['bubble', 'on-bubble'] },
  { title: 'Dark areas', use: 'bg- / text-', names: ['inverse', 'on-inverse', 'on-inverse-muted'] },
  { title: 'Controls', use: 'bg-', names: ['fill', 'disabled', 'control', 'control-hover', 'control-strong', 'thumb'] },
  { title: 'Brand and layers', use: 'bg- / ring- / outline-', names: ['brand', 'focus-ring', 'overlay', 'shade', 'avatar'] },
  {
    title: 'Errors',
    use: 'bg- / text- / border-',
    names: ['danger', 'danger-hover', 'danger-ink', 'danger-soft', 'danger-soft-hover', 'danger-line', 'danger-ring', 'on-danger'],
  },
  { title: 'Success', use: 'bg- / text- / border-', names: ['success', 'success-ink', 'success-soft', 'success-line'] },
  { title: 'Warnings', use: 'bg- / text- / border-', names: ['warning', 'warning-ink', 'warning-soft', 'warning-line'] },
  { title: 'Information', use: 'bg- / text- / border-', names: ['info-ink', 'info-soft', 'info-line'] },
  { title: 'Charts', use: 'bg-', names: ['chart-1', 'chart-2', 'chart-3', 'chart-4'] },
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
