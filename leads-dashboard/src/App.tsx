import { useEffect, useState } from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { useThemeMode } from '@/hooks/useThemeMode';
import { buildTheme } from '@/theme';
import Dashboard from '@/pages/Dashboard';
import GatekeeperTV from '@/pages/GatekeeperTV';

/** Roteamento simples via hash: `#/tv` abre o painel Gatekeeper para TV, sem afetar o dashboard padrão. */
function useHashRoute(): string {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return hash;
}

export default function App() {
  const [mode, toggleMode] = useThemeMode();
  const theme = buildTheme(mode);
  const hash = useHashRoute();

  if (hash === '#/tv') {
    return (
      <ThemeProvider theme={buildTheme('dark')}>
        <CssBaseline />
        <GatekeeperTV />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Dashboard mode={mode} onToggleMode={toggleMode} />
    </ThemeProvider>
  );
}
