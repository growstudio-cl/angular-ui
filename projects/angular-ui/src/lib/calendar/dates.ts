const pad = (value: number) => String(value).padStart(2, '0');

export function toIso(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function fromIso(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(iso: string, days: number): string {
  const date = fromIso(iso);
  date.setDate(date.getDate() + days);
  return toIso(date);
}

export function addMonths(iso: string, months: number): string {
  const date = fromIso(iso);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + months);
  date.setDate(Math.min(day, new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()));
  return toIso(date);
}

const short = new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'short', year: 'numeric' });
const long = new Intl.DateTimeFormat('es-CL', { dateStyle: 'full' });
const monthTitle = new Intl.DateTimeFormat('es-CL', { month: 'long', year: 'numeric' });

export const formatShort = (iso: string) => (iso ? short.format(fromIso(iso)) : '');
export const formatLong = (iso: string) => long.format(fromIso(iso));
export const formatMonth = (iso: string) => monthTitle.format(fromIso(iso));
