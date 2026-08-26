import { Grid, Stack, Typography } from '@mui/material';
import TvCard from './TvCard';
import { SlaSummary } from '@/types/gatekeeper';

const GREEN = '#16a34a';
const YELLOW = '#f59e0b';
const RED = '#dc2626';

/** Painel 1: SLA de primeiro contato (aguardando, dentro do SLA, vencido, tempo médio). */
export default function SlaPanel({ sla }: { sla: SlaSummary }) {
  return (
    <TvCard title="SLA de Primeiro Contato" accentColor={GREEN} minHeight={220}>
      <Grid container spacing={2}>
        <Grid item xs={6} md={3}>
          <Stack alignItems="center">
            <Typography variant="h2" fontWeight={800}>
              {sla.waiting}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.75 }}>
              Aguardando contato
            </Typography>
          </Stack>
        </Grid>
        <Grid item xs={6} md={3}>
          <Stack alignItems="center">
            <Typography variant="h2" fontWeight={800} sx={{ color: GREEN }}>
              {sla.onTime}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.75 }}>
              Dentro do SLA
            </Typography>
          </Stack>
        </Grid>
        <Grid item xs={6} md={3}>
          <Stack alignItems="center">
            <Typography variant="h2" fontWeight={800} sx={{ color: YELLOW }}>
              {sla.dueSoon}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.75 }}>
              Próximo do vencimento
            </Typography>
          </Stack>
        </Grid>
        <Grid item xs={6} md={3}>
          <Stack alignItems="center">
            <Typography variant="h2" fontWeight={800} sx={{ color: RED }}>
              {sla.overdue}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.75 }}>
              SLA vencido
            </Typography>
          </Stack>
        </Grid>
      </Grid>
      <Typography variant="body1" sx={{ mt: 1, opacity: 0.85 }}>
        Tempo médio até 1º contato:{' '}
        <strong>{sla.avgHoursToFirstContact != null ? `${sla.avgHoursToFirstContact.toFixed(1)}h` : '-'}</strong>
      </Typography>
    </TvCard>
  );
}
