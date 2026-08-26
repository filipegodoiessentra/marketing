/** Métricas agregadas exibidas nos cards de KPI do dashboard. */
export interface LeadKpis {
  totalLeads: number;
  newLeadsThisMonth: number;
  monthlyGrowthRate: number;
  leadsByStatus: CountByKey[];
  leadsByOwner: CountByKey[];
  leadsByCity: CountByKey[];
  leadsByCountry: CountByKey[];
  leadsByDay: TimeSeriesPoint[];
  monthlyHeatmap: HeatmapCell[];
}

export interface CountByKey {
  key: string;
  count: number;
}

export interface TimeSeriesPoint {
  date: string;
  count: number;
}

export interface HeatmapCell {
  month: string;
  day: number;
  count: number;
}
