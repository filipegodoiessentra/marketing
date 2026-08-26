import { Box, Toolbar } from '@mui/material';
import { ReactNode } from 'react';
import Sidebar from './Sidebar';

interface AppLayoutProps {
  header: ReactNode;
  children: ReactNode;
}

export default function AppLayout({ header, children }: AppLayoutProps) {
  return (
    <Box display="flex">
      <Sidebar />
      {header}
      <Box component="main" flexGrow={1} sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
        <Toolbar />
        <Box p={3}>{children}</Box>
      </Box>
    </Box>
  );
}
