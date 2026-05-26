import React from 'react';
import { Box } from '@mui/material';
import { ThemeStudio } from '@nithishdts001/theme-engine';
import { PageId } from '../types/pages';

interface ThemeEngineProps {
  onNavigate: (page: PageId) => void;
}

export function ThemeEngine({ onNavigate }: ThemeEngineProps) {
  return (
    <Box sx={{ width: '100%', height: '100%', overflow: 'none' }}>
      <ThemeStudio />
    </Box>
  );
}
