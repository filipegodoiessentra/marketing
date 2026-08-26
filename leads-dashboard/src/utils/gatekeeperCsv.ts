import * as XLSX from 'xlsx';
import { GatekeeperLead, Snapshot } from '@/types/gatekeeper';

const COLUMN_ALIASES: Record<string, keyof GatekeeperLead | 'skip'> = {
  owner: 'owner',
  name: 'name',
  topic: 'topic',
  company: 'company',
  city: 'city',
  country: 'country',
  priority: 'priority',
  status: 'status',
  campaign: 'campaign',
  createdon: 'createdOn',
  modifiedon: 'modifiedOn',
  stage: 'stage',
};

/** Converte datas no formato brasileiro `dd/MM/yyyy` (ou com hora) para `Date`. */
function parseBrDate(value: unknown): Date {
  if (value instanceof Date) return value;
  const str = String(value ?? '').trim();
  const match = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})(?:\s+(\d{1,2}):(\d{2}))?/);
  if (!match) return new Date(NaN);
  const [, d, m, y, h = '0', min = '0'] = match;
  const year = y.length === 2 ? 2000 + Number(y) : Number(y);
  return new Date(year, Number(m) - 1, Number(d), Number(h), Number(min));
}

/** Lê um arquivo CSV (delimitado por `;` ou `,`) e normaliza para `GatekeeperLead[]`. */
export async function parseGatekeeperCsv(file: File): Promise<GatekeeperLead[]> {
  const text = await file.text();
  const workbook = XLSX.read(text, { type: 'string', raw: true });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '' });

  return rows
    .map((row): GatekeeperLead | null => {
      const normalized: Partial<Record<keyof GatekeeperLead, string>> = {};

      for (const [rawKey, value] of Object.entries(row)) {
        const key = COLUMN_ALIASES[rawKey.trim().toLowerCase()];
        if (!key || key === 'skip') continue;
        normalized[key] = String(value ?? '').trim();
      }

      if (!normalized.name && !normalized.company) return null;

      return {
        owner: normalized.owner || 'Sem responsável',
        name: normalized.name || '',
        topic: (normalized.topic as unknown as string) || '',
        company: (normalized.company as unknown as string) || '',
        city: (normalized.city as unknown as string) || '',
        country: (normalized.country as unknown as string) || '',
        priority: (normalized.priority as unknown as string) || '',
        status: normalized.status || 'New',
        campaign: (normalized.campaign as unknown as string) || '',
        createdOn: parseBrDate(normalized.createdOn),
        modifiedOn: parseBrDate(normalized.modifiedOn),
        stage: (normalized.stage as unknown as string) || '',
      } as GatekeeperLead;
    })
    .filter((lead): lead is GatekeeperLead => lead !== null && !Number.isNaN(lead.createdOn.getTime()));
}

export async function parseSnapshot(file: File): Promise<Snapshot> {
  const leads = await parseGatekeeperCsv(file);
  return {
    id: `${file.name}-${file.lastModified}`,
    fileName: file.name,
    uploadedAt: new Date(),
    leads,
  };
}
