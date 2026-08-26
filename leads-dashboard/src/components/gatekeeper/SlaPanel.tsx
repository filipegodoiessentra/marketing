import { Grid, Stack, Typography } from '@mui/material';
import TvCard from './TvCard';
import { SlaSummary } from '@/types/gatekeeper';

const GREEN = '#16a34a';
const YELLOW = '#f59e0b';
const RED = '#dc2626';

/** Painel 1: SLA de primeiro contato (aguardando, dentro do SLA, vencido, tempo médio). */
export default function SlaPanel({ sla }: { sla: SlaSummary }) {
  return (
    <TvCard title="SLA de Primeiro Contato" accentColor={GREEN}>
      <Grid container spacing={1}>
        <Grid item xs={6} md={3}>
          <Stack alignItems="center">
            <Typography variant="h4" fontWeight={800}>
              {sla.waiting}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.75, textAlign: 'center' }}>
              Aguardando contato
            </Typography>
          </Stack>
        </Grid>
        <Grid item xs={6} md={3}>
          <Stack alignItems="center">
            <Typography variant="h4" fontWeight={800} sx={{ color: GREEN }}>
              {sla.onTime}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.75, textAlign: 'center' }}>
              Dentro do SLA
            </Typography>
          </Stack>
        </Grid>
        <Grid item xs={6} md={3}>
          <Stack alignItems="center">
            <Typography variant="h4" fontWeight={800} sx={{ color: YELLOW }}>
              {sla.dueSoon}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.75, textAlign: 'center' }}>
              Próximo do vencimento
            </Typography>
          </Stack>
        </Grid>
        <Grid item xs={6} md={3}>
          <Stack alignItems="center">
            <Typography variant="h4" fontWeight={800} sx={{ color: RED }}>
              {sla.overdue}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.75, textAlign: 'center' }}>
              SLA vencido
            </Typography>
          </Stack>
        </Grid>
      </Grid>
      <Typography variant="body2" sx={{ mt: 1, opacity: 0.85 }}>
        Tempo médio até 1º contato:{' '}
        <strong>{sla.avgHoursToFirstContact != null ? `${sla.avgHoursToFirstContact.toFixed(1)}h` : '-'}</strong>
      </Typography>
    </TvCard>
  );
}
