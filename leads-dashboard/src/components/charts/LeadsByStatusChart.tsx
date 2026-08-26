import { Card, CardContent, Typography, useTheme } from '@mui/material';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CountByKey } from '@/types/kpi';

interface LeadsByStatusChartProps {
  data: CountByKey[];
}

const COLORS = ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#7c3aed', '#0891b2'];

export default function LeadsByStatusChart({ data }: LeadsByStatusChartProps) {
  const theme = useTheme();

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Leads por Status
        </Typography>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="key"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={(entry) => `${entry.key}: ${entry.count}`}
            >
              {data.map((entry, index) => (
                <Cell key={entry.key} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend wrapperStyle={{ color: theme.palette.text.primary }} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
