import { Grid, Stack, Typography } from '@mui/material';
import TvCard from './TvCard';
import { StaleBuckets } from '@/types/gatekeeper';

/** Painel 3: leads parados sem atividade há 3, 7 e 30 dias. */
export default function StalePanel({ stale }: { stale: StaleBuckets }) {
  const items: { label: string; value: number; color: string }[] = [
    { label: 'Sem atividade 3 dias', value: stale.d3, color: '#f59e0b' },
    { label: 'Sem atividade 7 dias', value: stale.d7, color: '#f97316' },
    { label: 'Sem atividade 30 dias', value: stale.d30, color: '#dc2626' },
  ];

  return (
    <TvCard title="Leads Parados" accentColor="#dc2626" minHeight={220}>
      <Grid container spacing={2}>
        {items.map((item) => (
          <Grid item xs={12} md={4} key={item.label}>
            <Stack
              alignItems="center"
              justifyContent="center"
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: item.value > 0 ? `${item.color}33` : 'rgba(255,255,255,0.04)',
                border: `2px solid ${item.value > 0 ? item.color : 'transparent'}`,
                height: '100%',
              }}
            >
              <Typography variant="h2" fontWeight={800} sx={{ color: item.value > 0 ? item.color : '#fff' }}>
                {item.value}
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.8, textAlign: 'center' }}>
                {item.label}
              </Typography>
            </Stack>
          </Grid>
        ))}
      </Grid>
    </TvCard>
  );
}
