import { Card, CardContent, Box, Typography, useTheme } from '@mui/material';
import { ReactNode } from 'react';

interface KpiCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  accentColor?: string;
  trend?: string;
  trendPositive?: boolean;
}

export default function KpiCard({ title, value, icon, accentColor, trend, trendPositive }: KpiCardProps) {
  const theme = useTheme();
  const color = accentColor ?? theme.palette.primary.main;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {title}
            </Typography>
            <Typography variant="h4">{value}</Typography>
            {trend && (
              <Typography
                variant="caption"
                sx={{ color: trendPositive ? theme.palette.success.main : theme.palette.error.main }}
              >
                {trend}
              </Typography>
            )}
          </Box>
          <Box
            sx={{
              bgcolor: `${color}22`,
              color,
              borderRadius: '50%',
              width: 48,
              height: 48,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
