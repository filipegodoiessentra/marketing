import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchLeads } from '@/services/leadService';
import { Lead } from '@/types/lead';
import { LeadFilters } from '@/types/filters';
import { calculateKpis } from '@/utils/kpiUtils';

interface UseLeadsResult {
  leads: Lead[];
  filteredLeads: Lead[];
  kpis: ReturnType<typeof calculateKpis>;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

function applyClientFilters(leads: Lead[], filters: LeadFilters): Lead[] {
  const search = filters.search.trim().toLowerCase();

  return leads.filter((lead) => {
    if (filters.owner && lead.ownerName !== filters.owner) return false;
    if (filters.status && lead.statuscodeLabel !== filters.status) return false;

    if (search) {
      const haystack = [lead.fullname, lead.companyname, lead.emailaddress1]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(search)) return false;
    }

    return true;
  });
}

/**
 * Hook responsável por buscar leads do Dynamics 365, aplicar filtros
 * client-side (proprietário e busca textual) e calcular os KPIs derivados.
 */
export function useLeads(filters: LeadFilters): UseLeadsResult {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const loadLeads = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLeads(
        {
          startDate: filters.startDate ?? undefined,
          endDate: filters.endDate ?? undefined,
          city: filters.city ?? undefined,
          country: filters.country ?? undefined,
        },
        reloadToken === 0
      );
      setLeads(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar leads do Dynamics 365');
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.startDate, filters.endDate, filters.city, filters.country, reloadToken]);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const filteredLeads = useMemo(() => applyClientFilters(leads, filters), [leads, filters]);
  const kpis = useMemo(() => calculateKpis(filteredLeads), [filteredLeads]);

  const refresh = useCallback(() => setReloadToken((t) => t + 1), []);

  return { leads, filteredLeads, kpis, loading, error, refresh };
}
