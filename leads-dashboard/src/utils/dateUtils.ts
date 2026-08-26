import { format, parseISO } from 'date-fns';

export function formatDate(isoDate: string | null, pattern = 'dd/MM/yyyy HH:mm'): string {
  if (!isoDate) return '-';
  try {
    return format(parseISO(isoDate), pattern);
  } catch {
    return isoDate;
  }
}

export function toDynamicsIsoDate(date: Date): string {
  return date.toISOString();
}

export function startOfCurrentMonthIso(): string {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
}
