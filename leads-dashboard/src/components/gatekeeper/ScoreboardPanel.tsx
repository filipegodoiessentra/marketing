import { Box, Stack, Typography } from '@mui/material';
import TvCard from './TvCard';
import { ScoreboardEntry } from '@/types/gatekeeper';

const MEDALS = ['🥇', '🥈', '🥉'];

/** Painel 4: ranking dos vendedores em tempo real. */
export default function ScoreboardPanel({ entries }: { entries: ScoreboardEntry[] }) {
  return (
    <TvCard title="Placar dos Vendedores" accentColor="#f59e0b" minHeight={300}>
      <Stack spacing={1.5}>
        {entries.map((entry, idx) => (
          <Box
            key={entry.owner}
            sx={{
              p: 1.5,
              borderRadius: 1.5,
              bgcolor: idx === 0 ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.04)',
              border: idx === 0 ? '1px solid #f59e0b' : '1px solid transparent',
            }}
          >
            <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={1.5}>
              <Typography variant="h6" fontWeight={700}>
                {MEDALS[idx] ?? '•'} {entry.owner}
              </Typography>
              <Stack direction="row" spacing={3}>
                <Stat label="Recebidos" value={entry.received} />
                <Stat label="Trabalhados" value={entry.worked} />
                <Stat label="Convertidos" value={entry.converted} color="#16a34a" />
                <Stat label="Conversão" value={`${entry.conversionRate.toFixed(0)}%`} color="#16a34a" />
                <Stat
                  label="T. médio"
                  value={entry.avgResponseHours != null ? `${entry.avgResponseHours.toFixed(1)}h` : '-'}
                  color="#2563eb"
                />
              </Stack>
            </Stack>
          </Box>
        ))}
        {!entries.length && (
          <Typography variant="body2" sx={{ opacity: 0.6 }}>
            Sem dados carregados.
          </Typography>
        )}
      </Stack>
    </TvCard>
  );
}

function Stat({ label, value, color }: { label: string; value: number | string; color?: string }) {
  return (
    <Stack alignItems="center">
      <Typography variant="h6" fontWeight={800} sx={{ color: color ?? '#fff' }}>
        {value}
      </Typography>
      <Typography variant="caption" sx={{ opacity: 0.7 }}>
        {label}
      </Typography>
    </Stack>
  );
}
