import { Box, Paper, Typography } from '@mui/material';
import { ReactNode } from 'react';

interface TvCardProps {
  title: string;
  children: ReactNode;
  accentColor?: string;
  minHeight?: number;
}

/** Card padrão de alto contraste para o dashboard de TV (fundo escuro, título grande, corpo com scroll interno). */
export default function TvCard({ title, children, accentColor = '#2563eb', minHeight }: TvCardProps) {
  return (
    <Paper
      sx={{
        p: 1.5,
        height: '100%',
        minHeight,
        bgcolor: '#111827',
        color: '#fff',
        borderTop: `4px solid ${accentColor}`,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Typography variant="caption" sx={{ letterSpacing: 1, opacity: 0.75, fontWeight: 700, flexShrink: 0, mb: 0.75 }}>
        {title}
      </Typography>
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>{children}</Box>
    </Paper>
  );
    </Paper>
  );
}
