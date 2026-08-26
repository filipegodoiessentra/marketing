import { useEffect, useState } from 'react';
import { Box, Grid, Stack, Typography } from '@mui/material';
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

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), REFRESH_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#0b1220', color: '#fff', p: 3 }}>
      <Stack spacing={2.5}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={1}>
          <Typography variant="h4" fontWeight={800}>
            Gatekeeper — Painel de Vendas
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.7 }}>
            {now.toLocaleDateString('pt-BR')} • {now.toLocaleTimeString('pt-BR')}
          </Typography>
        </Stack>

        <UploadPanel
          snapshots={snapshots}
          currentSnapshotId={currentSnapshotId}
          onSelectSnapshot={setCurrentSnapshotId}
          onAddFiles={addFiles}
          onRemoveSnapshot={removeSnapshot}
          loading={loading}
          error={error}
        />

        {!metrics ? (
          <Typography variant="h6" sx={{ opacity: 0.6, textAlign: 'center', py: 8 }}>
            Carregue ao menos um arquivo CSV para exibir o painel.
          </Typography>
        ) : (
          <>
            <ExecutiveBar kpis={metrics.executive} deltaVsPrevious={metrics.deltaVsPrevious} />
            <AlertsBar alerts={metrics.alerts} />

            <Grid container spacing={2.5}>
              <Grid item xs={12} lg={6}>
                <SlaPanel sla={metrics.sla} />
              </Grid>
              <Grid item xs={12} lg={6}>
                <StalePanel stale={metrics.stale} />
              </Grid>

              <Grid item xs={12} lg={6}>
                <OwnerQueuePanel queues={metrics.ownerQueues} />
              </Grid>
              <Grid item xs={12} lg={6}>
                <ScoreboardPanel entries={metrics.scoreboard} />
              </Grid>

              <Grid item xs={12}>
                <FunnelPanel stages={metrics.funnel} />
              </Grid>
            </Grid>
          </>
        )}
      </Stack>
    </Box>
  );
}
