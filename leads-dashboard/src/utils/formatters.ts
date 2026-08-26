export function formatNumber(value: number): string {
  return new Intl.NumberFormat('pt-BR').format(value);
}

export function formatPercent(value: number): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

export function truncateText(text: string | null, maxLength = 30): string {
  if (!text) return '-';
  return text.length > maxLength ? `${text.slice(0, maxLength)}…` : text;
}
