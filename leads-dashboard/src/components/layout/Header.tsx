import { ReactNode } from 'react';
import { AppBar, Toolbar, Typography, IconButton, Box, Tooltip } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import RefreshIcon from '@mui/icons-material/Refresh';
import { ThemeMode } from '@/hooks/useThemeMode';
import { SIDEBAR_WIDTH } from './Sidebar';

interface HeaderProps {
  mode: ThemeMode;
  onToggleMode: () => void;
  onRefresh: () => void;
  children?: ReactNode;
}

export default function Header({ mode, onToggleMode, onRefresh, children }: HeaderProps) {
  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={0}
      sx={{
        width: `calc(100% - ${SIDEBAR_WIDTH}px)`,
        ml: `${SIDEBAR_WIDTH}px`,
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar sx={{ gap: 2, flexWrap: 'wrap', py: 1 }}>
        <Typography variant="h6" sx={{ flexShrink: 0 }}>
          Análise de Leads
        </Typography>

        <Box flex={1} minWidth={200}>
          {children}
        </Box>

        <Tooltip title="Atualizar dados">
          <IconButton onClick={onRefresh}>
            <RefreshIcon />
          </IconButton>
        </Tooltip>

        <Tooltip title={mode === 'dark' ? 'Tema claro' : 'Tema escuro'}>
          <IconButton onClick={onToggleMode}>
            {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}
