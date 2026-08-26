/**
 * Representa a entidade `lead` do Dynamics 365, incluindo os valores
 * formatados retornados via anotações OData (`@OData.Community.Display.V1.FormattedValue`).
 */
export interface Lead {
  leadid: string;
  fullname: string | null;
  companyname: string | null;
  emailaddress1: string | null;
  createdon: string;
  modifiedon: string;
  statuscode: number | null;
  statuscodeLabel: string | null;
  statecode: number | null;
  statecodeLabel: string | null;
  address1_city: string | null;
  address1_country: string | null;
  ownerId: string | null;
  ownerName: string | null;
}

/** Formato bruto de um registro `lead` retornado pela Web API do Dynamics. */
export interface DynamicsLeadRaw {
  leadid: string;
  fullname: string | null;
  companyname: string | null;
  emailaddress1: string | null;
  createdon: string;
  modifiedon: string;
  statuscode: number | null;
  'statuscode@OData.Community.Display.V1.FormattedValue'?: string;
  statecode: number | null;
  'statecode@OData.Community.Display.V1.FormattedValue'?: string;
  address1_city: string | null;
  address1_country: string | null;
  _ownerid_value: string | null;
  '_ownerid_value@OData.Community.Display.V1.FormattedValue'?: string;
}

/** Envelope de resposta padrão da Web API do Dynamics (com paginação via `@odata.nextLink`). */
export interface DynamicsListResponse<T> {
  value: T[];
  '@odata.nextLink'?: string;
  '@odata.context'?: string;
}
