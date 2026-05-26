import React, { useState, ReactNode } from 'react';
import { Box } from '@mui/material';
import { AppHeader } from './AppHeader';
import { AppSidebar } from './AppSidebar';
import { AppFooter } from './AppFooter';
import { PageId } from '../types/pages';

interface AppShellProps {
  children: (activePage: PageId, onNavigate: (p: PageId) => void) => ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [activePage, setActivePage] = useState<PageId>('dashboard');

  const handleHamburger = () => {
    if (sidebarOpen) {
      setSidebarOpen(false);
      setSidebarExpanded(false);
    } else {
      setSidebarOpen(true);
    }
  };

  const handleCloseSidebar = () => {
    setSidebarOpen(false);
    setSidebarExpanded(false);
  };

  const handleToggleExpand = () => {
    setSidebarExpanded((prev) => !prev);
  };

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppHeader onHamburgerClick={handleHamburger} onNavigate={handleNavigate} />

      <Box
        sx={{
          display: 'flex',
          flex: 1,
          mt: '64px',
          mb: '40px',
        }}
      >
        <AppSidebar
          isOpen={sidebarOpen}
          isExpanded={sidebarExpanded}
          onToggleExpand={handleToggleExpand}
          onClose={handleCloseSidebar}
          activePage={activePage}
          onNavigate={handleNavigate}
        />

        <Box
          component="main"
          sx={{
            flex: 1,
            width: '100%',
            overflow: 'auto',
            bgcolor: 'background.default',
            minHeight: 'calc(100vh - 64px - 40px)',
            '&::-webkit-scrollbar': {
              width: 6,
            },
            '&::-webkit-scrollbar-thumb': {
              bgcolor: 'divider',
              borderRadius: 3,
            },
            '&::-webkit-scrollbar-track': {
              bgcolor: 'transparent',
            },
          }}
        >
          {children(activePage, handleNavigate)}
        </Box>
      </Box>

      <AppFooter />
    </Box>
  );
}
