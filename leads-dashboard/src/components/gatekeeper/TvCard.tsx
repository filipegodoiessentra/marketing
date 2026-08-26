import { Paper, Stack, Typography } from '@mui/material';
import { ReactNode } from 'react';

interface TvCardProps {
  title: string;
  children: ReactNode;
  accentColor?: string;
  minHeight?: number;
}

/** Card padrão de alto contraste para o dashboard de TV (fundo escuro, título grande). */
export default function TvCard({ title, children, accentColor = '#2563eb', minHeight }: TvCardProps) {
  return (
    <Paper
      sx={{
        p: 2.5,
        height: '100%',
        minHeight,
        bgcolor: '#111827',
        color: '#fff',
        borderTop: `4px solid ${accentColor}`,
      }}
    >
      <Stack spacing={1.5} sx={{ height: '100%' }}>
        <Typography variant="overline" sx={{ letterSpacing: 1.5, opacity: 0.75, fontWeight: 700 }}>
          {title}
        </Typography>
        {children}
      </Stack>
    </Paper>
  );
}
