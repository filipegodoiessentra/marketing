import { Lead } from '@/types/lead';
import { CountByKey, HeatmapCell, LeadKpis, TimeSeriesPoint } from '@/types/kpi';

function countBy(leads: Lead[], selector: (lead: Lead) => string | null): CountByKey[] {
  const counts = new Map<string, number>();

  leads.forEach((lead) => {
    const key = selector(lead) ?? 'Não informado';
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });

  return Array.from(counts.entries())
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count);
}

function buildLeadsByDay(leads: Lead[]): TimeSeriesPoint[] {
  const counts = new Map<string, number>();

  leads.forEach((lead) => {
    const day = lead.createdon.slice(0, 10);
    counts.set(day, (counts.get(day) ?? 0) + 1);
  });

  return Array.from(counts.entries())
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => (a.date < b.date ? -1 : 1));
}

function buildMonthlyHeatmap(leads: Lead[]): HeatmapCell[] {
  const counts = new Map<string, number>();

  leads.forEach((lead) => {
    const created = new Date(lead.createdon);
    const month = `${created.getFullYear()}-${String(created.getMonth() + 1).padStart(2, '0')}`;
    const day = created.getDate();
    const key = `${month}|${day}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });

  return Array.from(counts.entries()).map(([key, count]) => {
    const [month, day] = key.split('|');
    return { month, day: Number(day), count };
  });
}

function calculateMonthlyGrowthRate(leads: Lead[]): number {
  const now = new Date();
  const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const previousMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);

  const currentMonthCount = leads.filter((l) => new Date(l.createdon) >= currentMonthStart).length;
  const previousMonthCount = leads.filter(
    (l) => new Date(l.createdon) >= previousMonthStart && new Date(l.createdon) < currentMonthStart
  ).length;

  if (previousMonthCount === 0) {
    return currentMonthCount > 0 ? 100 : 0;
  }

  return Number((((currentMonthCount - previousMonthCount) / previousMonthCount) * 100).toFixed(1));
}

export function calculateKpis(leads: Lead[]): LeadKpis {
  const now = new Date();
  const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const newLeadsThisMonth = leads.filter((l) => new Date(l.createdon) >= currentMonthStart).length;

  return {
    totalLeads: leads.length,
    newLeadsThisMonth,
    monthlyGrowthRate: calculateMonthlyGrowthRate(leads),
    leadsByStatus: countBy(leads, (l) => l.statuscodeLabel),
    leadsByOwner: countBy(leads, (l) => l.ownerName),
    leadsByCity: countBy(leads, (l) => l.address1_city),
    leadsByCountry: countBy(leads, (l) => l.address1_country),
    leadsByDay: buildLeadsByDay(leads),
    monthlyHeatmap: buildMonthlyHeatmap(leads),
  };
}
