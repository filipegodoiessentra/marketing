import { fetchAllPages } from './dynamicsApi';
import { getCached, setCached } from './cacheService';
import { DynamicsLeadRaw, Lead } from '@/types/lead';
import { LeadFilters } from '@/types/filters';

const LEAD_SELECT_FIELDS = [
  'leadid',
  'fullname',
  'companyname',
  'emailaddress1',
  'createdon',
  'modifiedon',
  'statuscode',
  'statecode',
  'address1_city',
  'address1_country',
  '_ownerid_value',
].join(',');

function mapRawLead(raw: DynamicsLeadRaw): Lead {
  return {
    leadid: raw.leadid,
    fullname: raw.fullname,
    companyname: raw.companyname,
    emailaddress1: raw.emailaddress1,
    createdon: raw.createdon,
    modifiedon: raw.modifiedon,
    statuscode: raw.statuscode,
    statuscodeLabel: raw['statuscode@OData.Community.Display.V1.FormattedValue'] ?? null,
    statecode: raw.statecode,
    statecodeLabel: raw['statecode@OData.Community.Display.V1.FormattedValue'] ?? null,
    address1_city: raw.address1_city,
    address1_country: raw.address1_country,
    ownerId: raw._ownerid_value,
    ownerName: raw['_ownerid_value@OData.Community.Display.V1.FormattedValue'] ?? null,
  };
}

function buildFilterClause(filters: Partial<LeadFilters>): string {
  const clauses: string[] = [];

  if (filters.startDate) {
    clauses.push(`createdon ge ${filters.startDate}`);
  }
  if (filters.endDate) {
    clauses.push(`createdon le ${filters.endDate}`);
  }
  if (filters.city) {
    clauses.push(`address1_city eq '${filters.city.replace(/'/g, "''")}'`);
  }
  if (filters.country) {
    clauses.push(`address1_country eq '${filters.country.replace(/'/g, "''")}'`);
  }

  return clauses.join(' and ');
}

/**
 * Busca todos os leads no Dynamics 365 respeitando os filtros informados,
 * seguindo paginação via `@odata.nextLink` e utilizando cache local por TTL.
 */
export async function fetchLeads(filters: Partial<LeadFilters> = {}, useCache = true): Promise<Lead[]> {
  const filterClause = buildFilterClause(filters);
  const cacheKey = `leads:${filterClause}`;

  if (useCache) {
    const cached = getCached<Lead[]>(cacheKey);
    if (cached) return cached;
  }

  const params = new URLSearchParams();
  params.set('$select', LEAD_SELECT_FIELDS);
  params.set('$orderby', 'createdon desc');
  if (filterClause) {
    params.set('$filter', filterClause);
  }

  const url = `leads?${params.toString()}`;
  const rawLeads = await fetchAllPages<DynamicsLeadRaw>(url);
  const leads = rawLeads.map(mapRawLead);

  setCached(cacheKey, leads);
  return leads;
}
