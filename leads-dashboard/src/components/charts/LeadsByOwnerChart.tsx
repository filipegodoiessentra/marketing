import { Card, CardContent, Typography, useTheme } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CountByKey } from '@/types/kpi';

interface LeadsByOwnerChartProps {
  data: CountByKey[];
}

export default function LeadsByOwnerChart({ data }: LeadsByOwnerChartProps) {
  const theme = useTheme();
  const chartData = data.slice(0, 8);

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Leads por Proprietário
        </Typography>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
            <XAxis dataKey="key" fontSize={11} angle={-15} textAnchor="end" height={60} interval={0} />
            <YAxis allowDecimals={false} fontSize={12} />
            <Tooltip />
            <Bar dataKey="count" name="Leads" fill={theme.palette.primary.main} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
