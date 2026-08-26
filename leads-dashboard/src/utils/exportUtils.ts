import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { Lead } from '@/types/lead';

const EXPORT_COLUMNS: { key: keyof Lead; header: string }[] = [
  { key: 'fullname', header: 'Nome' },
  { key: 'companyname', header: 'Empresa' },
  { key: 'emailaddress1', header: 'E-mail' },
  { key: 'createdon', header: 'Criado em' },
  { key: 'modifiedon', header: 'Modificado em' },
  { key: 'statuscodeLabel', header: 'Status' },
  { key: 'statecodeLabel', header: 'Situação' },
  { key: 'address1_city', header: 'Cidade' },
  { key: 'address1_country', header: 'País' },
  { key: 'ownerName', header: 'Proprietário' },
];

function toRows(leads: Lead[]): Record<string, string>[] {
  return leads.map((lead) =>
    EXPORT_COLUMNS.reduce((row, col) => {
      row[col.header] = String(lead[col.key] ?? '');
      return row;
    }, {} as Record<string, string>)
  );
}

export function exportLeadsToExcel(leads: Lead[], fileName = 'leads.xlsx'): void {
  const rows = toRows(leads);
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Leads');

  const buffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([buffer], { type: 'application/octet-stream' });
  saveAs(blob, fileName);
}

export function exportLeadsToCsv(leads: Lead[], fileName = 'leads.csv'): void {
  const rows = toRows(leads);
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const csv = XLSX.utils.sheet_to_csv(worksheet);

  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, fileName);
}
