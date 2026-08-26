import { useRef } from 'react';
import { Box, Button, Chip, Paper, Stack, Typography } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import DeleteIcon from '@mui/icons-material/Delete';
import { Snapshot } from '@/types/gatekeeper';

interface UploadPanelProps {
  snapshots: Snapshot[];
  currentSnapshotId: string | null;
  onSelectSnapshot: (id: string) => void;
  onAddFiles: (files: FileList) => void;
  onRemoveSnapshot: (id: string) => void;
  loading: boolean;
  error: string | null;
}

/** Painel de upload de múltiplos CSVs (snapshots do relatório) e seletor do snapshot ativo. */
export default function UploadPanel({
  snapshots,
  currentSnapshotId,
  onSelectSnapshot,
  onAddFiles,
  onRemoveSnapshot,
  loading,
  error,
}: UploadPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Paper sx={{ p: 2, bgcolor: '#111827', color: '#fff' }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={2}>
        <Stack direction="row" alignItems="center" gap={1.5} flexWrap="wrap">
          <Button
            variant="contained"
            startIcon={<UploadFileIcon />}
            onClick={() => inputRef.current?.click()}
            disabled={loading}
          >
            Carregar CSV(s)
          </Button>
          <input
            ref={inputRef}
            type="file"
            accept=".csv"
            multiple
            hidden
            onChange={(e) => {
              if (e.target.files?.length) onAddFiles(e.target.files);
              e.target.value = '';
            }}
          />
          {loading && <Typography variant="body2">Processando...</Typography>}
          {error && (
            <Typography variant="body2" color="error.light">
              {error}
            </Typography>
          )}
          {!snapshots.length && (
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              Envie um ou mais exports CSV (snapshots do mesmo relatório) para alimentar o painel.
            </Typography>
          )}
        </Stack>

        {snapshots.length > 1 && (
          <Stack direction="row" gap={1} flexWrap="wrap">
            <Typography variant="body2" sx={{ opacity: 0.7, alignSelf: 'center' }}>
              Snapshot ativo:
            </Typography>
            {snapshots.map((snap) => (
              <Chip
                key={snap.id}
                label={`${snap.fileName} (${snap.leads.length})`}
                color={snap.id === currentSnapshotId ? 'primary' : 'default'}
                onClick={() => onSelectSnapshot(snap.id)}
                onDelete={() => onRemoveSnapshot(snap.id)}
                deleteIcon={<DeleteIcon />}
                sx={{ color: snap.id === currentSnapshotId ? '#fff' : '#e5e7eb' }}
              />
            ))}
          </Stack>
        )}
      </Stack>
      <Box sx={{ mt: 1, opacity: 0.6 }}>
        <Typography variant="caption">
          Colunas esperadas: Owner; Name; Topic; Company; City; Country; Priority; Status; Campaign; CreatedOn;
          ModifiedOn; Stage. SLA/follow-ups são aproximados a partir de CreatedOn, ModifiedOn e Status.
        </Typography>
      </Box>
    </Paper>
  );
}
