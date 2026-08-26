import { Grid, Typography } from '@mui/material';
import TvCard from './TvCard';
import { ExecutiveKpis } from '@/types/gatekeeper';

interface ExecutiveBarProps {
  kpis: ExecutiveKpis;
  deltaVsPrevious: { totalLeads: number; converted: number } | null;
}

function Metric({ value, label, color }: { value: string; label: string; color?: string }) {
  return (
    <TvCard title={label} accentColor={color}>
      <Typography variant="h3" fontWeight={800} sx={{ color: color ?? '#fff' }}>
        {value}
      </Typography>
    </TvCard>
  );
}

/** Barra superior com os indicadores executivos gerais do mês. */
export default function ExecutiveBar({ kpis, deltaVsPrevious }: ExecutiveBarProps) {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6} md={2.4}>
        <Metric
          value={
            kpis.totalLeadsMonth.toString() +
            (deltaVsPrevious ? ` (${deltaVsPrevious.totalLeads >= 0 ? '+' : ''}${deltaVsPrevious.totalLeads})` : '')
          }
          label="Total de leads no mês"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={2.4}>
        <Metric value={`${kpis.overallConversion.toFixed(1)}%`} label="Conversão geral" color="#16a34a" />
      </Grid>
      <Grid item xs={12} sm={6} md={2.4}>
        <Metric
          value={kpis.avgResponseHours != null ? `${kpis.avgResponseHours.toFixed(1)}h` : '-'}
          label="Tempo médio de resposta"
          color="#2563eb"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={2.4}>
        <Metric value={kpis.lateLeads.toString()} label="Leads em atraso" color="#f59e0b" />
      </Grid>
      <Grid item xs={12} sm={6} md={2.4}>
        <Metric value={kpis.criticalLeads.toString()} label="Leads críticos" color="#dc2626" />
      </Grid>
    </Grid>
  );
}
