import { Box, Stack, Typography } from '@mui/material';
import TvCard from './TvCard';
import { FunnelStage } from '@/types/gatekeeper';

/** Painel 5: funil Gatekeeper com taxas de conversão entre etapas. */
export default function FunnelPanel({ stages }: { stages: FunnelStage[] }) {
  const max = Math.max(1, ...stages.map((s) => s.count));

  return (
    <TvCard title="Funil Gatekeeper" accentColor="#7c3aed" minHeight={260}>
      <Stack spacing={1}>
        {stages.map((stage, idx) => {
          const width = (stage.count / max) * 100;
          const prev = idx > 0 ? stages[idx - 1].count : null;
          const rate = prev ? (stage.count / prev) * 100 : null;

          return (
            <Stack key={stage.label} direction="row" alignItems="center" spacing={1.5}>
              <Typography variant="body1" sx={{ width: 170, flexShrink: 0 }}>
                {stage.label}
              </Typography>
              <Box sx={{ flex: 1, bgcolor: 'rgba(255,255,255,0.08)', borderRadius: 1, position: 'relative', height: 32 }}>
                <Box
                  sx={{
                    width: `${Math.max(width, 4)}%`,
                    height: '100%',
                    borderRadius: 1,
                    bgcolor: '#7c3aed',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    pr: 1,
                  }}
                >
                  <Typography variant="body2" fontWeight={700}>
                    {stage.count}
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body2" sx={{ width: 60, opacity: 0.75, textAlign: 'right' }}>
                {rate != null ? `${rate.toFixed(0)}%` : '-'}
              </Typography>
            </Stack>
          );
        })}
      </Stack>
    </TvCard>
  );
}
