import { useCallback, useMemo, useState } from 'react';
import { GatekeeperLead, GatekeeperMetrics, Snapshot } from '@/types/gatekeeper';
import { parseSnapshot } from '@/utils/gatekeeperCsv';
import { computeGatekeeperMetrics } from '@/utils/gatekeeperMetrics';

const WINDOW_DAYS = 30;
const ALLOWED_OWNERS = ['pablo', 'cristiana', 'matheus'];

/** Mantém apenas os leads criados nos últimos WINDOW_DAYS dias (janela móvel a partir de agora). */
function filterLast30Days(leads: GatekeeperLead[]): GatekeeperLead[] {
  const cutoff = Date.now() - WINDOW_DAYS * 24 * 60 * 60 * 1000;
  return leads.filter((lead) => lead.createdOn.getTime() >= cutoff);
}

/** Mantém apenas os leads dos vendedores permitidos (Pablo, Cristiana e Matheus). */
function filterAllowedOwners(leads: GatekeeperLead[]): GatekeeperLead[] {
  return leads.filter((lead) => ALLOWED_OWNERS.some((name) => lead.owner.toLowerCase().includes(name)));
}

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
    return computeGatekeeperMetrics(
      filterAllowedOwners(filterLast30Days(activeSnapshot.leads)),
      previousSnapshot ? filterAllowedOwners(filterLast30Days(previousSnapshot.leads)) : null
    );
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
