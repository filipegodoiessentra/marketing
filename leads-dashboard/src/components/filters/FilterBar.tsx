import { Box, Grid, TextField, MenuItem, InputAdornment, Button } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { LeadFilters } from '@/types/filters';
import { CountByKey } from '@/types/kpi';

interface FilterBarProps {
  filters: LeadFilters;
  onChange: <K extends keyof LeadFilters>(key: K, value: LeadFilters[K]) => void;
  onReset: () => void;
  cityOptions: CountByKey[];
  countryOptions: CountByKey[];
  ownerOptions: CountByKey[];
  statusOptions: CountByKey[];
}

export default function FilterBar({
  filters,
  onChange,
  onReset,
  cityOptions,
  countryOptions,
  ownerOptions,
  statusOptions,
}: FilterBarProps) {
  return (
    <Box>
      <Grid container spacing={1.5} alignItems="center">
        <Grid item xs={6} sm={3} md={1.5}>
          <TextField
            label="Data inicial"
            type="date"
            size="small"
            fullWidth
            InputLabelProps={{ shrink: true }}
            value={filters.startDate?.slice(0, 10) ?? ''}
            onChange={(e) => onChange('startDate', e.target.value ? `${e.target.value}T00:00:00Z` : null)}
          />
        </Grid>
        <Grid item xs={6} sm={3} md={1.5}>
          <TextField
            label="Data final"
            type="date"
            size="small"
            fullWidth
            InputLabelProps={{ shrink: true }}
            value={filters.endDate?.slice(0, 10) ?? ''}
            onChange={(e) => onChange('endDate', e.target.value ? `${e.target.value}T23:59:59Z` : null)}
          />
        </Grid>
        <Grid item xs={6} sm={3} md={1.7}>
          <TextField
            select
            label="Cidade"
            size="small"
            fullWidth
            value={filters.city ?? ''}
            onChange={(e) => onChange('city', e.target.value || null)}
          >
            <MenuItem value="">Todas</MenuItem>
            {cityOptions.map((opt) => (
              <MenuItem key={opt.key} value={opt.key}>
                {opt.key} ({opt.count})
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={6} sm={3} md={1.7}>
          <TextField
            select
            label="País"
            size="small"
            fullWidth
            value={filters.country ?? ''}
            onChange={(e) => onChange('country', e.target.value || null)}
          >
            <MenuItem value="">Todos</MenuItem>
            {countryOptions.map((opt) => (
              <MenuItem key={opt.key} value={opt.key}>
                {opt.key} ({opt.count})
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={6} sm={4} md={1.7}>
          <TextField
            select
            label="Proprietário"
            size="small"
            fullWidth
            value={filters.owner ?? ''}
            onChange={(e) => onChange('owner', e.target.value || null)}
          >
            <MenuItem value="">Todos</MenuItem>
            {ownerOptions.map((opt) => (
              <MenuItem key={opt.key} value={opt.key}>
                {opt.key} ({opt.count})
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={6} sm={4} md={1.7}>
          <TextField
            select
            label="Status"
            size="small"
            fullWidth
            value={filters.status ?? ''}
            onChange={(e) => onChange('status', e.target.value || null)}
          >
            <MenuItem value="">Todos</MenuItem>
            {statusOptions.map((opt) => (
              <MenuItem key={opt.key} value={opt.key}>
                {opt.key} ({opt.count})
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={8} sm={4} md={1.7}>
          <TextField
            placeholder="Buscar leads..."
            size="small"
            fullWidth
            value={filters.search}
            onChange={(e) => onChange('search', e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
        </Grid>
        <Grid item xs={4} sm={2} md={0.2}>
          <Button startIcon={<RestartAltIcon />} onClick={onReset} size="small">
            Limpar
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
