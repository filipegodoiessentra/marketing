import { Box, Chip, Stack, Typography } from '@mui/material';
import TvCard from './TvCard';
import { OwnerQueue } from '@/types/gatekeeper';

/** Painel 2: fila de ações por vendedor (hoje, D+3, D+7, D+30), destacando quem tem mais pendências. */
export default function OwnerQueuePanel({ queues }: { queues: OwnerQueue[] }) {
  const maxPending = Math.max(1, ...queues.map((q) => q.today + q.d3 + q.d7 + q.d30));

  return (
    <TvCard title="Fila de Ações dos Vendedores" accentColor="#2563eb" minHeight={280}>
      <Stack spacing={1.5}>
        {queues.map((q) => {
          const pending = q.today + q.d3 + q.d7 + q.d30;
          const isTop = pending === maxPending && pending > 0;
          return (
            <Box
              key={q.owner}
              sx={{
                p: 1.25,
                borderRadius: 1.5,
                bgcolor: isTop ? 'rgba(220,38,38,0.18)' : 'rgba(255,255,255,0.04)',
                border: isTop ? '1px solid #dc2626' : '1px solid transparent',
              }}
            >
              <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={1}>
                <Typography variant="h6" fontWeight={700}>
                  {q.owner} {isTop && '🔥'}
                </Typography>
                <Stack direction="row" spacing={1}>
                  <Chip size="small" label={`Hoje: ${q.today}`} color="error" variant={q.today ? 'filled' : 'outlined'} />
                  <Chip size="small" label={`D+3: ${q.d3}`} sx={{ bgcolor: '#f59e0b', color: '#000' }} />
                  <Chip size="small" label={`D+7: ${q.d7}`} sx={{ bgcolor: '#f97316', color: '#000' }} />
                  <Chip size="small" label={`D+30: ${q.d30}`} sx={{ bgcolor: '#dc2626', color: '#fff' }} />
                </Stack>
              </Stack>
            </Box>
          );
        })}
        {!queues.length && (
          <Typography variant="body2" sx={{ opacity: 0.6 }}>
            Sem dados carregados.
          </Typography>
        )}
      </Stack>
    </TvCard>
  );
}
