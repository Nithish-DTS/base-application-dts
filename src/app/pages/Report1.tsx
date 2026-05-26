import React from 'react';
import { Box } from '@mui/material';
import { URMProvider, URMViewer } from 'dts-universal-report-module';
import { PageId } from '../types/pages';
import employees from '../Json/employees.json';

interface Report1Props {
  onNavigate: (page: PageId) => void;
}

export function Report1({ onNavigate }: Report1Props) {
  return (
    <URMProvider>
      <Box sx={{ width: '100%', height: '100%', overflow: 'hidden' }}>
        <URMViewer data={employees} autoLoad={true} />
      </Box>
    </URMProvider>
  );
}
