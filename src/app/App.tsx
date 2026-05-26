import React, { useEffect } from 'react';
import { Fade, Box } from '@mui/material';
import { ThemeProvider as EngineProvider } from '@nithishdts001/theme-engine';
import { AppThemeProvider } from './context/ThemeContext';
import { AppSettingsProvider, useAppSettings } from './context/AppSettingsContext';
import { AppShell } from './components/AppShell';
import { PageId } from './types/pages';
import { Dashboard } from './pages/Dashboard';
import { Operations } from './pages/Operations';
import { Report1 } from './pages/Report1';
import { Report2 } from './pages/Report2';
import { ThemeEngine } from './pages/ThemeEngine';
import { Settings } from './pages/Settings';

function PageRouter({ page, onNavigate }: { page: PageId; onNavigate: (p: PageId) => void }) {
  switch (page) {
    case 'dashboard':
      return <Dashboard onNavigate={onNavigate} />;
    case 'operations':
      return <Operations onNavigate={onNavigate} />;
    case 'report1':
      return <Report1 onNavigate={onNavigate} />;
    case 'report2':
      return <Report2 onNavigate={onNavigate} />;
    case 'themeEngine':
      return <ThemeEngine onNavigate={onNavigate} />;
    case 'settings':
      return <Settings onNavigate={onNavigate} />;
    default:
      return <Dashboard onNavigate={onNavigate} />;
  }
}

function AppContent() {
  const { settings } = useAppSettings();

  useEffect(() => {
    document.title = settings.appName;
  }, [settings.appName]);

  return (
    <AppShell>
      {(activePage, onNavigate) => (
        <Fade in timeout={220}>
          <Box sx={{ height: '100%' }}>
            <PageRouter page={activePage} onNavigate={onNavigate} />
          </Box>
        </Fade>
      )}
    </AppShell>
  );
}

export default function App() {
  return (
    <EngineProvider>
      <AppSettingsProvider>
        <AppThemeProvider>
          <AppContent />
        </AppThemeProvider>
      </AppSettingsProvider>
    </EngineProvider>
  );
}
