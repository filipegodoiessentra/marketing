import { Card, CardContent, Typography, useTheme } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CountByKey } from '@/types/kpi';

interface TopCitiesChartProps {
  data: CountByKey[];
}

export default function TopCitiesChart({ data }: TopCitiesChartProps) {
  const theme = useTheme();
  const chartData = [...data].slice(0, 10).reverse();

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Top Cidades
        </Typography>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
            <XAxis type="number" allowDecimals={false} fontSize={12} />
            <YAxis type="category" dataKey="key" width={100} fontSize={12} />
            <Tooltip />
            <Bar dataKey="count" name="Leads" fill={theme.palette.secondary.main} radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
