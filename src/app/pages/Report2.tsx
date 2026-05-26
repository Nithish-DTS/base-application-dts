import React from 'react';
import { Box } from '@mui/material';
import { URMProvider, URMViewer } from 'dts-universal-report-module';
import { PageId } from '../types/pages';
import tasks from '../Json/tasks.json';

interface Report2Props {
  onNavigate: (page: PageId) => void;
}

export function Report2({ onNavigate }: Report2Props) {
  return (
    <URMProvider>
      <Box sx={{ width: '100%', height: '100%', overflow: 'hidden' }}>
        <URMViewer data={tasks} autoLoad={true} />
      </Box>
    </URMProvider>
  );
}
