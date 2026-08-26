import { Alert, Grid } from '@mui/material';
import AppLayout from '@/components/layout/AppLayout';
import Header from '@/components/layout/Header';
import FilterBar from '@/components/filters/FilterBar';
import KpiCardsRow from '@/components/kpi/KpiCardsRow';
import LeadsByDayChart from '@/components/charts/LeadsByDayChart';
import LeadsByOwnerChart from '@/components/charts/LeadsByOwnerChart';
import LeadsByStatusChart from '@/components/charts/LeadsByStatusChart';
import TopCitiesChart from '@/components/charts/TopCitiesChart';
import MonthlyHeatmap from '@/components/charts/MonthlyHeatmap';
import LeadsTable from '@/components/table/LeadsTable';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';
import { useLeads } from '@/hooks/useLeads';
import { useLeadFilters } from '@/hooks/useLeadFilters';
import { ThemeMode } from '@/hooks/useThemeMode';

interface DashboardProps {
  mode: ThemeMode;
  onToggleMode: () => void;
}

export default function Dashboard({ mode, onToggleMode }: DashboardProps) {
  const { filters, updateFilter, resetFilters } = useLeadFilters();
  const { filteredLeads, kpis, loading, error, refresh } = useLeads(filters);

  const header = (
    <Header mode={mode} onToggleMode={onToggleMode} onRefresh={refresh}>
      <FilterBar
        filters={filters}
        onChange={updateFilter}
        onReset={resetFilters}
        cityOptions={kpis.leadsByCity}
        countryOptions={kpis.leadsByCountry}
        ownerOptions={kpis.leadsByOwner}
        statusOptions={kpis.leadsByStatus}
      />
    </Header>
  );

  if (loading) {
    return (
      <AppLayout header={header}>
        <LoadingSkeleton />
      </AppLayout>
    );
  }

  if (error) {
    return (
      <AppLayout header={header}>
        <Alert severity="error">{error}</Alert>
      </AppLayout>
    );
  }

  return (
    <AppLayout header={header}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <KpiCardsRow kpis={kpis} />
        </Grid>

        <Grid item xs={12} md={7}>
          <LeadsByDayChart data={kpis.leadsByDay} />
        </Grid>
        <Grid item xs={12} md={5}>
          <LeadsByStatusChart data={kpis.leadsByStatus} />
        </Grid>

        <Grid item xs={12} md={6}>
          <LeadsByOwnerChart data={kpis.leadsByOwner} />
        </Grid>
        <Grid item xs={12} md={6}>
          <TopCitiesChart data={kpis.leadsByCity} />
        </Grid>

        <Grid item xs={12}>
          <MonthlyHeatmap data={kpis.monthlyHeatmap} />
        </Grid>

        <Grid item xs={12}>
          <LeadsTable leads={filteredLeads} />
        </Grid>
      </Grid>
    </AppLayout>
  );
}
