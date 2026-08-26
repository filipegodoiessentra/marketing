import { useMemo, useState } from 'react';
import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TablePagination,
  TextField,
  Box,
  Typography,
  Button,
  Stack,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import { Lead } from '@/types/lead';
import { formatDate } from '@/utils/dateUtils';
import { truncateText } from '@/utils/formatters';
import { exportLeadsToCsv, exportLeadsToExcel } from '@/utils/exportUtils';

interface Column {
  key: keyof Lead;
  label: string;
  render?: (lead: Lead) => string;
}

const COLUMNS: Column[] = [
  { key: 'fullname', label: 'Nome' },
  { key: 'companyname', label: 'Empresa' },
  { key: 'emailaddress1', label: 'E-mail' },
  { key: 'createdon', label: 'Criado em', render: (l) => formatDate(l.createdon) },
  { key: 'statuscodeLabel', label: 'Status' },
  { key: 'address1_city', label: 'Cidade' },
  { key: 'address1_country', label: 'País' },
  { key: 'ownerName', label: 'Proprietário' },
];

interface LeadsTableProps {
  leads: Lead[];
}

type Order = 'asc' | 'desc';

export default function LeadsTable({ leads }: LeadsTableProps) {
  const [orderBy, setOrderBy] = useState<keyof Lead>('createdon');
  const [order, setOrder] = useState<Order>('desc');
  const [columnFilters, setColumnFilters] = useState<Partial<Record<keyof Lead, string>>>({});
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleSort = (key: keyof Lead) => {
    if (orderBy === key) {
      setOrder(order === 'asc' ? 'desc' : 'asc');
    } else {
      setOrderBy(key);
      setOrder('asc');
    }
  };

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) =>
      COLUMNS.every((col) => {
        const filterValue = columnFilters[col.key];
        if (!filterValue) return true;
        const cellValue = String(lead[col.key] ?? '').toLowerCase();
        return cellValue.includes(filterValue.toLowerCase());
      })
    );
  }, [leads, columnFilters]);

  const sortedLeads = useMemo(() => {
    const sorted = [...filteredLeads].sort((a, b) => {
      const aVal = String(a[orderBy] ?? '');
      const bVal = String(b[orderBy] ?? '');
      return aVal.localeCompare(bVal);
    });
    return order === 'asc' ? sorted : sorted.reverse();
  }, [filteredLeads, orderBy, order]);

  const paginatedLeads = sortedLeads.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Card>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={1}>
          <Typography variant="h6">Leads Detalhados ({sortedLeads.length})</Typography>
          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={() => exportLeadsToExcel(sortedLeads)}
            >
              Excel
            </Button>
            <Button
              size="small"
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={() => exportLeadsToCsv(sortedLeads)}
            >
              CSV
            </Button>
          </Stack>
        </Box>

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                {COLUMNS.map((col) => (
                  <TableCell key={col.key}>
                    <TableSortLabel
                      active={orderBy === col.key}
                      direction={orderBy === col.key ? order : 'asc'}
                      onClick={() => handleSort(col.key)}
                    >
                      {col.label}
                    </TableSortLabel>
                  </TableCell>
                ))}
              </TableRow>
              <TableRow>
                {COLUMNS.map((col) => (
                  <TableCell key={`filter-${col.key}`}>
                    <TextField
                      variant="standard"
                      placeholder="Filtrar..."
                      size="small"
                      fullWidth
                      value={columnFilters[col.key] ?? ''}
                      onChange={(e) => {
                        setPage(0);
                        setColumnFilters((prev) => ({ ...prev, [col.key]: e.target.value }));
                      }}
                    />
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedLeads.map((lead) => (
                <TableRow key={lead.leadid} hover>
                  {COLUMNS.map((col) => (
                    <TableCell key={col.key}>
                      {col.render ? col.render(lead) : truncateText(String(lead[col.key] ?? '-'), 40)}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={sortedLeads.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(Number(e.target.value));
            setPage(0);
          }}
          rowsPerPageOptions={[10, 25, 50, 100]}
        />
      </CardContent>
    </Card>
  );
}
