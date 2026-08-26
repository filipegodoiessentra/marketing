import { Card, CardContent, Typography, useTheme } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TimeSeriesPoint } from '@/types/kpi';
import { formatDate } from '@/utils/dateUtils';

interface LeadsByDayChartProps {
  data: TimeSeriesPoint[];
}

export default function LeadsByDayChart({ data }: LeadsByDayChartProps) {
  const theme = useTheme();

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Leads criados por dia
        </Typography>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
            <XAxis dataKey="date" tickFormatter={(d) => formatDate(d, 'dd/MM')} fontSize={12} />
            <YAxis allowDecimals={false} fontSize={12} />
            <Tooltip labelFormatter={(d) => formatDate(String(d), 'dd/MM/yyyy')} />
            <Line
              type="monotone"
              dataKey="count"
              name="Leads"
              stroke={theme.palette.primary.main}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
