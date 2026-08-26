import { createTheme, Theme } from '@mui/material/styles';
import { ThemeMode } from '@/hooks/useThemeMode';

export function buildTheme(mode: ThemeMode): Theme {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: { main: '#2563eb' },
      secondary: { main: '#f59e0b' },
      success: { main: '#16a34a' },
      error: { main: '#dc2626' },
      warning: { main: '#f59e0b' },
      background: {
        default: isDark ? '#0f172a' : '#f4f6fb',
        paper: isDark ? '#1e293b' : '#ffffff',
      },
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: '"Segoe UI", Roboto, Arial, sans-serif',
      h4: { fontWeight: 700 },
      h6: { fontWeight: 600 },
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            boxShadow: isDark
              ? '0 4px 20px rgba(0,0,0,0.4)'
              : '0 4px 20px rgba(15, 23, 42, 0.06)',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow: isDark
              ? '0 4px 20px rgba(0,0,0,0.4)'
              : '0 4px 20px rgba(15, 23, 42, 0.06)',
          },
        },
      },
    },
  });
}
