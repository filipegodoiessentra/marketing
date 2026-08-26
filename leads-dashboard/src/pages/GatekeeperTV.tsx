import { useEffect, useMemo, useState } from 'react';
import { Box, Grid, IconButton, Stack, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import UploadPanel from '@/components/gatekeeper/UploadPanel';
import ExecutiveBar from '@/components/gatekeeper/ExecutiveBar';
import AlertsBar from '@/components/gatekeeper/AlertsBar';
import SlaPanel from '@/components/gatekeeper/SlaPanel';
import OwnerQueuePanel from '@/components/gatekeeper/OwnerQueuePanel';
import StalePanel from '@/components/gatekeeper/StalePanel';
import ScoreboardPanel from '@/components/gatekeeper/ScoreboardPanel';
import FunnelPanel from '@/components/gatekeeper/FunnelPanel';
import { useGatekeeperData } from '@/hooks/useGatekeeperData';

const REFRESH_INTERVAL_MS = 60_000;
const SLIDE_INTERVAL_MS = 15_000;

/** Dashboard "Gatekeeper" para exibição contínua em TV (1920x1080), alimentado por CSVs carregados. */
export default function GatekeeperTV() {
  const {
    snapshots,
    currentSnapshotId,
    setCurrentSnapshotId,
    metrics,
    loading,
    error,
    addFiles,
    removeSnapshot,
  } = useGatekeeperData();

  const [now, setNow] = useState(new Date());
  const [uploadOpen, setUploadOpen] = useState(true);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), REFRESH_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  // Recolhe automaticamente o painel de upload assim que houver dados carregados.
  useEffect(() => {
    if (metrics) setUploadOpen(false);
  }, [!!metrics]);

  const slides = useMemo(
    () => [
      { label: 'SLA & Parados', node: (m: NonNullable<typeof metrics>) => (
        <Grid container spacing={1.5} sx={{ height: '100%' }}>
          <Grid item xs={12} lg={6} sx={{ height: '100%' }}>
            <SlaPanel sla={m.sla} />
          </Grid>
          <Grid item xs={12} lg={6} sx={{ height: '100%' }}>
            <StalePanel stale={m.stale} />
          </Grid>
        </Grid>
      ) },
      { label: 'Vendedores', node: (m: NonNullable<typeof metrics>) => (
        <Grid container spacing={1.5} sx={{ height: '100%' }}>
          <Grid item xs={12} lg={6} sx={{ height: '100%' }}>
            <OwnerQueuePanel queues={m.ownerQueues} />
          </Grid>
          <Grid item xs={12} lg={6} sx={{ height: '100%' }}>
            <ScoreboardPanel entries={m.scoreboard} />
          </Grid>
        </Grid>
      ) },
      { label: 'Funil', node: (m: NonNullable<typeof metrics>) => (
        <Box sx={{ height: '100%' }}>
          <FunnelPanel stages={m.funnel} />
        </Box>
      ) },
    ],
    [],
  );

  useEffect(() => {
    if (!metrics) return;
    const id = setInterval(() => setSlide((s) => (s + 1) % slides.length), SLIDE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [metrics, slides.length]);

  return (
    <Box sx={{ height: '100vh', bgcolor: '#0b1220', color: '#fff', p: 2, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <Stack spacing={1.5} sx={{ height: '100%' }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={1} sx={{ flexShrink: 0 }}>
          <Typography variant="h5" fontWeight={800}>
            Gatekeeper — Painel de Vendas
          </Typography>
          <Stack direction="row" alignItems="center" gap={1.5}>
            <Typography variant="subtitle1" sx={{ opacity: 0.7 }}>
              {now.toLocaleDateString('pt-BR')} • {now.toLocaleTimeString('pt-BR')}
            </Typography>
            <IconButton size="small" onClick={() => setUploadOpen((v) => !v)} sx={{ color: '#fff' }}>
              {uploadOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </IconButton>
          </Stack>
        </Stack>

        {uploadOpen && (
          <Box sx={{ flexShrink: 0 }}>
            <UploadPanel
              snapshots={snapshots}
              currentSnapshotId={currentSnapshotId}
              onSelectSnapshot={setCurrentSnapshotId}
              onAddFiles={addFiles}
              onRemoveSnapshot={removeSnapshot}
              loading={loading}
              error={error}
            />
          </Box>
        )}

        {!metrics ? (
          <Typography variant="h6" sx={{ opacity: 0.6, textAlign: 'center', py: 8 }}>
            Carregue ao menos um arquivo CSV para exibir o painel.
          </Typography>
        ) : (
          <>
            <Box sx={{ flexShrink: 0 }}>
              <ExecutiveBar kpis={metrics.executive} deltaVsPrevious={metrics.deltaVsPrevious} />
            </Box>
            <Box sx={{ flexShrink: 0 }}>
              <AlertsBar alerts={metrics.alerts} />
            </Box>

            <Box sx={{ flex: 1, minHeight: 0 }}>{slides[slide].node(metrics)}</Box>

            <Stack direction="row" justifyContent="center" spacing={1} sx={{ flexShrink: 0 }}>
              {slides.map((s, idx) => (
                <Box
                  key={s.label}
                  onClick={() => setSlide(idx)}
                  sx={{
                    px: 1.5,
                    py: 0.4,
                    borderRadius: 4,
                    fontSize: 12,
                    cursor: 'pointer',
                    bgcolor: idx === slide ? '#2563eb' : 'rgba(255,255,255,0.08)',
                    color: '#fff',
                  }}
                >
                  {s.label}
                </Box>
              ))}
            </Stack>
          </>
        )}
      </Stack>
    </Box>
  );
}
