import { useCallback, useState } from 'react';
import { DEFAULT_LEAD_FILTERS, LeadFilters } from '@/types/filters';

export function useLeadFilters() {
  const [filters, setFilters] = useState<LeadFilters>(DEFAULT_LEAD_FILTERS);

  const updateFilter = useCallback(<K extends keyof LeadFilters>(key: K, value: LeadFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => setFilters(DEFAULT_LEAD_FILTERS), []);

  return { filters, updateFilter, resetFilters };
}
