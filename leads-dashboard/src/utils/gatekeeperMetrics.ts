import { differenceInCalendarDays, differenceInHours, isToday } from 'date-fns';
import {
  AlertCounts,
  ExecutiveKpis,
  FunnelStage,
  GatekeeperLead,
  GatekeeperMetrics,
  OwnerQueue,
  ScoreboardEntry,
  SlaSummary,
  StaleBuckets,
} from '@/types/gatekeeper';

/** Status considerado "aguardando primeiro contato" — lead ainda não trabalhado. */
const NEW_STATUS_KEYWORDS = ['new', 'novo'];
const PROPOSAL_KEYWORDS = ['propos'];
const NEGOTIATION_KEYWORDS = ['negoc'];
const CONVERTED_KEYWORDS = ['won', 'ganho', 'convert', 'qualified', 'qualificado'];

const SLA_TARGET_HOURS = 24;
const SLA_DUE_SOON_HOURS = 18;

function includesAny(value: string, keywords: string[]): boolean {
  const lower = value.toLowerCase();
  return keywords.some((k) => lower.includes(k));
}

export function isNewLead(lead: GatekeeperLead): boolean {
  return includesAny(lead.status, NEW_STATUS_KEYWORDS);
}

export function isConverted(lead: GatekeeperLead): boolean {
  return includesAny(lead.stage, CONVERTED_KEYWORDS) || includesAny(lead.status, CONVERTED_KEYWORDS);
}

/** Aproxima horas úteis entre duas datas descontando sábados e domingos inteiros. */
function businessHoursBetween(start: Date, end: Date): number {
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return NaN;
  if (end <= start) return 0;
  let hours = differenceInHours(end, start);
  const cursor = new Date(start);
  cursor.setHours(0, 0, 0, 0);
  const endDay = new Date(end);
  endDay.setHours(0, 0, 0, 0);

  while (cursor < endDay) {
    const day = cursor.getDay();
    if (day === 0 || day === 6) hours -= 24;
    cursor.setDate(cursor.getDate() + 1);
  }
  return Math.max(0, hours);
}

function daysSinceModified(lead: GatekeeperLead, now: Date): number {
  return differenceInCalendarDays(now, lead.modifiedOn);
}

function computeSla(leads: GatekeeperLead[], now: Date): SlaSummary {
  const waitingLeads = leads.filter(isNewLead);
  let onTime = 0;
  let dueSoon = 0;
  let overdue = 0;

  waitingLeads.forEach((lead) => {
    const elapsed = businessHoursBetween(lead.createdOn, now);
    if (elapsed >= SLA_TARGET_HOURS) overdue += 1;
    else if (elapsed >= SLA_DUE_SOON_HOURS) dueSoon += 1;
    else onTime += 1;
  });

  const contactedLeads = leads.filter((l) => !isNewLead(l));
  const responseHours = contactedLeads
    .map((l) => businessHoursBetween(l.createdOn, l.modifiedOn))
    .filter((h) => !Number.isNaN(h));
  const avgHoursToFirstContact = responseHours.length
    ? responseHours.reduce((a, b) => a + b, 0) / responseHours.length
    : null;

  return { waiting: waitingLeads.length, onTime, dueSoon, overdue, avgHoursToFirstContact };
}

function computeOwnerQueues(leads: GatekeeperLead[], now: Date): OwnerQueue[] {
  const byOwner = new Map<string, GatekeeperLead[]>();
  leads.forEach((lead) => {
    const list = byOwner.get(lead.owner) ?? [];
    list.push(lead);
    byOwner.set(lead.owner, list);
  });

  return Array.from(byOwner.entries())
    .map(([owner, ownerLeads]): OwnerQueue => {
      let today = 0;
      let d3 = 0;
      let d7 = 0;
      let d30 = 0;

      ownerLeads.forEach((lead) => {
        if (isNewLead(lead)) {
          today += 1;
          return;
        }
        const days = daysSinceModified(lead, now);
        if (days === 3 || days === 7 || days === 30) today += 1;
        if (days >= 3 && days < 7) d3 += 1;
        else if (days >= 7 && days < 30) d7 += 1;
        else if (days >= 30) d30 += 1;
      });

      return { owner, today, d3, d7, d30, total: ownerLeads.length };
    })
    .sort((a, b) => b.today + b.d3 + b.d7 + b.d30 - (a.today + a.d3 + a.d7 + a.d30));
}

function computeStale(leads: GatekeeperLead[], now: Date): StaleBuckets {
  const stale = { d3: 0, d7: 0, d30: 0 };
  leads.forEach((lead) => {
    const days = daysSinceModified(lead, now);
    if (days >= 30) stale.d30 += 1;
    else if (days >= 7) stale.d7 += 1;
    else if (days >= 3) stale.d3 += 1;
  });
  return stale;
}

function computeScoreboard(leads: GatekeeperLead[]): ScoreboardEntry[] {
  const byOwner = new Map<string, GatekeeperLead[]>();
  leads.forEach((lead) => {
    const list = byOwner.get(lead.owner) ?? [];
    list.push(lead);
    byOwner.set(lead.owner, list);
  });

  return Array.from(byOwner.entries())
    .map(([owner, ownerLeads]): ScoreboardEntry => {
      const received = ownerLeads.length;
      const worked = ownerLeads.filter((l) => !isNewLead(l)).length;
      const converted = ownerLeads.filter(isConverted).length;
      const responseHours = ownerLeads
        .filter((l) => !isNewLead(l))
        .map((l) => businessHoursBetween(l.createdOn, l.modifiedOn))
        .filter((h) => !Number.isNaN(h));
      const avgResponseHours = responseHours.length
        ? responseHours.reduce((a, b) => a + b, 0) / responseHours.length
        : null;

      return {
        owner,
        received,
        worked,
        converted,
        conversionRate: received ? (converted / received) * 100 : 0,
        avgResponseHours,
      };
    })
    .sort((a, b) => b.converted - a.converted || b.conversionRate - a.conversionRate);
}

function computeFunnel(leads: GatekeeperLead[]): FunnelStage[] {
  const received = leads.length;
  const distributed = leads.filter((l) => l.owner && l.owner !== 'Sem responsável').length;
  const firstContact = leads.filter((l) => !isNewLead(l)).length;
  const proposals = leads.filter((l) => includesAny(l.stage, PROPOSAL_KEYWORDS)).length;
  const negotiations = leads.filter((l) => includesAny(l.stage, NEGOTIATION_KEYWORDS)).length;
  const converted = leads.filter(isConverted).length;

  return [
    { label: 'Leads Recebidos', count: received },
    { label: 'Leads Distribuídos', count: distributed },
    { label: 'Primeiro Contato', count: firstContact },
    { label: 'Propostas', count: proposals },
    { label: 'Negociações', count: negotiations },
    { label: 'Convertidos', count: converted },
  ];
}

function computeExecutive(leads: GatekeeperLead[], sla: SlaSummary, now: Date): ExecutiveKpis {
  const monthLeads = leads.filter(
    (l) => l.createdOn.getMonth() === now.getMonth() && l.createdOn.getFullYear() === now.getFullYear()
  );
  const converted = leads.filter(isConverted).length;
  const late = leads.filter((l) => daysSinceModified(l, now) >= 7).length;
  const critical = leads.filter((l) => daysSinceModified(l, now) >= 30).length + sla.overdue;

  return {
    totalLeadsMonth: monthLeads.length,
    overallConversion: leads.length ? (converted / leads.length) * 100 : 0,
    avgResponseHours: sla.avgHoursToFirstContact,
    lateLeads: late,
    criticalLeads: critical,
  };
}

function computeAlerts(leads: GatekeeperLead[], sla: SlaSummary, stale: StaleBuckets): AlertCounts {
  return {
    staleOver7: stale.d7 + stale.d30,
    slaOverdue: sla.overdue,
    followUpOverdue: stale.d3 + stale.d7 + stale.d30,
    updatedToday: leads.filter((l) => isToday(l.modifiedOn)).length,
  };
}

export function computeGatekeeperMetrics(
  leads: GatekeeperLead[],
  previousLeads: GatekeeperLead[] | null,
  now: Date = new Date()
): GatekeeperMetrics {
  const sla = computeSla(leads, now);
  const stale = computeStale(leads, now);

  return {
    sla,
    ownerQueues: computeOwnerQueues(leads, now),
    stale,
    scoreboard: computeScoreboard(leads),
    funnel: computeFunnel(leads),
    executive: computeExecutive(leads, sla, now),
    alerts: computeAlerts(leads, sla, stale),
    deltaVsPrevious: previousLeads
      ? {
          totalLeads: leads.length - previousLeads.length,
          converted: leads.filter(isConverted).length - previousLeads.filter(isConverted).length,
        }
      : null,
  };
}
