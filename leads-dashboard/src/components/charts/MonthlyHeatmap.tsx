import { Fragment } from 'react';
import { Card, CardContent, Typography, Box, Tooltip as MuiTooltip, useTheme } from '@mui/material';
import { HeatmapCell } from '@/types/kpi';

interface MonthlyHeatmapProps {
  data: HeatmapCell[];
}

const DAYS_IN_MONTH = 31;

function getColor(count: number, max: number, primaryColor: string): string {
  if (count === 0) return 'transparent';
  const intensity = Math.min(1, count / (max || 1));
  const alpha = 0.15 + intensity * 0.85;
  return `${primaryColor}${Math.round(alpha * 255)
    .toString(16)
    .padStart(2, '0')}`;
}

export default function MonthlyHeatmap({ data }: MonthlyHeatmapProps) {
  const theme = useTheme();
  const months = Array.from(new Set(data.map((d) => d.month))).sort();
  const maxCount = Math.max(1, ...data.map((d) => d.count));

  const cellByKey = new Map(data.map((cell) => [`${cell.month}|${cell.day}`, cell.count]));

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Evolução Mensal (Heatmap)
        </Typography>
        <Box sx={{ overflowX: 'auto' }}>
          <Box display="grid" gridTemplateColumns={`80px repeat(${DAYS_IN_MONTH}, 18px)`} gap="2px">
            <Box />
            {Array.from({ length: DAYS_IN_MONTH }, (_, i) => (
              <Typography key={i} variant="caption" textAlign="center" color="text.secondary">
                {i + 1}
              </Typography>
            ))}

            {months.map((month) => (
              <Fragment key={month}>
                <Typography variant="caption" color="text.secondary" alignSelf="center">
                  {month}
                </Typography>
                {Array.from({ length: DAYS_IN_MONTH }, (_, i) => {
                  const day = i + 1;
                  const count = cellByKey.get(`${month}|${day}`) ?? 0;
                  return (
                    <MuiTooltip key={`${month}-${day}`} title={`${month}-${String(day).padStart(2, '0')}: ${count} leads`}>
                      <Box
                        sx={{
                          width: 18,
                          height: 18,
                          borderRadius: '3px',
                          bgcolor: getColor(count, maxCount, theme.palette.primary.main),
                          border: `1px solid ${theme.palette.divider}`,
                        }}
                      />
                    </MuiTooltip>
                  );
                })}
              </Fragment>
            ))}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
