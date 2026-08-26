/** Lead normalizado a partir do CSV de exportação (Owner;Name;Topic;Company;City;Country;Priority;Status;Campaign;CreatedOn;ModifiedOn;Stage). */
export interface GatekeeperLead {
  owner: string;
  name: string;
  topic: string;
  company: string;
  city: string;
  country: string;
  priority: string;
  status: string;
  campaign: string;
  createdOn: Date;
  modifiedOn: Date;
  stage: string;
}

/** Um arquivo CSV carregado pelo usuário, tratado como snapshot do relatório em uma data. */
export interface Snapshot {
  id: string;
  fileName: string;
  uploadedAt: Date;
  leads: GatekeeperLead[];
}

export type SlaStatus = 'onTime' | 'dueSoon' | 'overdue';

export interface SlaSummary {
  waiting: number;
  onTime: number;
  dueSoon: number;
  overdue: number;
  avgHoursToFirstContact: number | null;
}

export interface FollowUpBucket {
  today: number;
  d3: number;
  d7: number;
  d30: number;
}

export interface OwnerQueue {
  owner: string;
  today: number;
  d3: number;
  d7: number;
  d30: number;
  total: number;
}

export interface StaleBuckets {
  d3: number;
  d7: number;
  d30: number;
}

export interface ScoreboardEntry {
  owner: string;
  received: number;
  worked: number;
  converted: number;
  conversionRate: number;
  avgResponseHours: number | null;
}

export interface FunnelStage {
  label: string;
  count: number;
}

export interface ExecutiveKpis {
  totalLeadsMonth: number;
  overallConversion: number;
  avgResponseHours: number | null;
  lateLeads: number;
  criticalLeads: number;
}

export interface AlertCounts {
  staleOver7: number;
  slaOverdue: number;
  followUpOverdue: number;
  updatedToday: number;
}

export interface GatekeeperMetrics {
  sla: SlaSummary;
  ownerQueues: OwnerQueue[];
  stale: StaleBuckets;
  scoreboard: ScoreboardEntry[];
  funnel: FunnelStage[];
  executive: ExecutiveKpis;
  alerts: AlertCounts;
  deltaVsPrevious: {
    totalLeads: number;
    converted: number;
  } | null;
}
