import { Alert, Grid } from '@mui/material';
import { AlertCounts } from '@/types/gatekeeper';

/** Widgets de alerta automático (SLA vencido, follow-up vencido, leads parados, atualizados hoje). */
export default function AlertsBar({ alerts }: { alerts: AlertCounts }) {
  const items: { severity: 'error' | 'warning' | 'success'; text: string; show: boolean }[] = [
    { severity: 'error', text: `🔴 ${alerts.staleOver7} leads sem atividade há mais de 7 dias`, show: alerts.staleOver7 > 0 },
    { severity: 'error', text: `🔴 ${alerts.slaOverdue} leads com SLA vencido`, show: alerts.slaOverdue > 0 },
    { severity: 'warning', text: `🟠 ${alerts.followUpOverdue} follow-ups vencidos`, show: alerts.followUpOverdue > 0 },
    { severity: 'success', text: `🟢 ${alerts.updatedToday} leads atualizados hoje`, show: true },
  ];

  return (
    <Grid container spacing={1.5}>
      {items
        .filter((i) => i.show)
        .map((item) => (
          <Grid item xs={12} md={3} key={item.text}>
            <Alert severity={item.severity} variant="filled" sx={{ fontWeight: 700 }}>
              {item.text}
            </Alert>
          </Grid>
        ))}
    </Grid>
  );
}
