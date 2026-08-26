import { useCallback, useMemo, useState } from 'react';
import { GatekeeperMetrics, Snapshot } from '@/types/gatekeeper';
import { parseSnapshot } from '@/utils/gatekeeperCsv';
import { computeGatekeeperMetrics } from '@/utils/gatekeeperMetrics';

interface UseGatekeeperDataResult {
  snapshots: Snapshot[];
  currentSnapshotId: string | null;
  setCurrentSnapshotId: (id: string) => void;
  metrics: GatekeeperMetrics | null;
  loading: boolean;
  error: string | null;
  addFiles: (files: FileList | File[]) => Promise<void>;
  removeSnapshot: (id: string) => void;
  clearAll: () => void;
}

/** Gerencia os snapshots CSV carregados e calcula as métricas do snapshot selecionado (o mais recente por padrão). */
export function useGatekeeperData(): UseGatekeeperDataResult {
  const [snapshots, setSnapshots] = useState<Snapshot[]>([]);
  const [currentSnapshotId, setCurrentSnapshotId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addFiles = useCallback(async (files: FileList | File[]) => {
    setLoading(true);
    setError(null);
    try {
      const parsed = await Promise.all(Array.from(files).map(parseSnapshot));
      setSnapshots((prev) => {
        const merged = [...prev, ...parsed];
        return merged;
      });
      const last = parsed[parsed.length - 1];
      if (last) setCurrentSnapshotId(last.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao processar arquivo CSV');
    } finally {
      setLoading(false);
    }
  }, []);

  const removeSnapshot = useCallback((id: string) => {
    setSnapshots((prev) => prev.filter((s) => s.id !== id));
    setCurrentSnapshotId((cur) => (cur === id ? null : cur));
  }, []);

  const clearAll = useCallback(() => {
    setSnapshots([]);
    setCurrentSnapshotId(null);
  }, []);

  const orderedSnapshots = useMemo(
    () => [...snapshots].sort((a, b) => a.uploadedAt.getTime() - b.uploadedAt.getTime()),
    [snapshots]
  );

  const activeSnapshot = useMemo(() => {
    if (!orderedSnapshots.length) return null;
    return orderedSnapshots.find((s) => s.id === currentSnapshotId) ?? orderedSnapshots[orderedSnapshots.length - 1];
  }, [orderedSnapshots, currentSnapshotId]);

  const previousSnapshot = useMemo(() => {
    if (!activeSnapshot) return null;
    const idx = orderedSnapshots.findIndex((s) => s.id === activeSnapshot.id);
    return idx > 0 ? orderedSnapshots[idx - 1] : null;
  }, [orderedSnapshots, activeSnapshot]);

  const metrics = useMemo(() => {
    if (!activeSnapshot) return null;
    return computeGatekeeperMetrics(activeSnapshot.leads, previousSnapshot?.leads ?? null);
  }, [activeSnapshot, previousSnapshot]);

  return {
    snapshots: orderedSnapshots,
    currentSnapshotId: activeSnapshot?.id ?? null,
    setCurrentSnapshotId,
    metrics,
    loading,
    error,
    addFiles,
    removeSnapshot,
    clearAll,
  };
}
