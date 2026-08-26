import { Grid } from '@mui/material';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import NewReleasesIcon from '@mui/icons-material/NewReleases';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import PublicIcon from '@mui/icons-material/Public';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import KpiCard from './KpiCard';
import { LeadKpis } from '@/types/kpi';
import { formatNumber, formatPercent } from '@/utils/formatters';

interface KpiCardsRowProps {
  kpis: LeadKpis;
}

export default function KpiCardsRow({ kpis }: KpiCardsRowProps) {
  const topStatus = kpis.leadsByStatus[0];
  const topOwner = kpis.leadsByOwner[0];
  const topCity = kpis.leadsByCity[0];
  const topCountry = kpis.leadsByCountry[0];

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6} md={3}>
        <KpiCard title="Total de Leads" value={formatNumber(kpis.totalLeads)} icon={<PeopleAltIcon />} />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <KpiCard
          title="Novos no Mês"
          value={formatNumber(kpis.newLeadsThisMonth)}
          icon={<NewReleasesIcon />}
          accentColor="#16a34a"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <KpiCard
          title="Crescimento Mensal"
          value={formatPercent(kpis.monthlyGrowthRate)}
          icon={<TrendingUpIcon />}
          accentColor={kpis.monthlyGrowthRate >= 0 ? '#16a34a' : '#dc2626'}
          trend={kpis.monthlyGrowthRate >= 0 ? 'Em alta vs. mês anterior' : 'Em queda vs. mês anterior'}
          trendPositive={kpis.monthlyGrowthRate >= 0}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <KpiCard
          title="Status mais comum"
          value={topStatus ? topStatus.key : '-'}
          icon={<AssignmentIndIcon />}
          accentColor="#f59e0b"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <KpiCard
          title="Proprietário destaque"
          value={topOwner ? topOwner.key : '-'}
          icon={<AssignmentIndIcon />}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <KpiCard title="Top Cidade" value={topCity ? topCity.key : '-'} icon={<LocationCityIcon />} />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <KpiCard title="Top País" value={topCountry ? topCountry.key : '-'} icon={<PublicIcon />} />
      </Grid>
    </Grid>
  );
}
