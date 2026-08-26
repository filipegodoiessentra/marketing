/** Filtros aplicados sobre a listagem de leads. */
export interface LeadFilters {
  startDate: string | null;
  endDate: string | null;
  city: string | null;
  country: string | null;
  owner: string | null;
  status: string | null;
  search: string;
}

export const DEFAULT_LEAD_FILTERS: LeadFilters = {
  startDate: null,
  endDate: null,
  city: null,
  country: null,
  owner: null,
  status: null,
  search: '',
};
