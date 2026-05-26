import React from 'react';
import {
  Box,
  Typography,
  Breadcrumbs,
  Link as MuiLink,
  Button,
  Card,
  Grid,
  Chip,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import { PageId } from '../types/pages';

interface OperationsProps {
  onNavigate: (page: PageId) => void;
}

export function Operations({ onNavigate }: OperationsProps) {
  const projects = [
    { name: 'Data Warehouse', status: 'Active', color: 'success' as const, progress: 68, lead: 'Karthik Rao', due: 'Dec 2025', progressColor: '#0b57d0' },
    { name: 'Mobile App v2', status: 'Active', color: 'success' as const, progress: 45, lead: 'Sneha Reddy', due: 'Nov 2025', progressColor: '#0b57d0' },
    { name: 'CRM Redesign', status: 'Active', color: 'success' as const, progress: 82, lead: 'Priya Sharma', due: 'Oct 2025', progressColor: '#137333' },
    { name: 'ERP Migration', status: 'On Hold', color: 'warning' as const, progress: 34, lead: 'Arun Pillai', due: 'Jan 2026', progressColor: '#b06000' },
    { name: 'API Gateway', status: 'Active', color: 'success' as const, progress: 91, lead: 'Vikram Nair', due: 'Sep 2025', progressColor: '#137333' },
    { name: 'Analytics Dashboard', status: 'In Progress', color: 'info' as const, progress: 56, lead: 'Divya Menon', due: 'Feb 2026', progressColor: '#0b57d0' },
  ];

  const teamData = [
    { dept: 'Engineering', headcount: 40, tasks: 112, utilisation: 92, chipColor: 'error' as const },
    { dept: 'Product', headcount: 35, tasks: 87, utilisation: 84, chipColor: 'warning' as const },
    { dept: 'Sales', headcount: 28, tasks: 64, utilisation: 78, chipColor: 'success' as const },
    { dept: 'HR', headcount: 22, tasks: 38, utilisation: 65, chipColor: 'info' as const },
    { dept: 'Finance', headcount: 18, tasks: 29, utilisation: 71, chipColor: 'success' as const },
    { dept: 'Marketing', headcount: 12, tasks: 22, utilisation: 58, chipColor: 'info' as const },
    { dept: 'Operations', headcount: 10, tasks: 16, utilisation: 62, chipColor: 'info' as const },
  ];

  return (
    <Box sx={{ p:3 }}>
      {/* Breadcrumb */}
      <Breadcrumbs sx={{ mb: 0.75 }}>
        <MuiLink
          component="button"
          underline="hover"
          onClick={() => onNavigate('dashboard')}
          sx={{
            fontSize: '0.8125rem',
            color: 'text.secondary',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            p: 0,
          }}
        >
          Dashboard
        </MuiLink>
        <Typography sx={{ fontSize: '0.8125rem', color: 'text.primary' }}>Operations</Typography>
      </Breadcrumbs>

      {/* Page Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: 2.5,
              bgcolor: 'action.selected',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <BusinessIcon sx={{ color: 'primary.main', fontSize: 20 }} />
          </Box>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 300, letterSpacing: '-0.02em', color: 'text.primary', lineHeight: 1.2 }}>
              Operations Overview
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.25 }}>
              Project status · Team capacity · Cross-module navigation
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            size="small"
            onClick={() => onNavigate('report1')}
            sx={{ borderRadius: 2, fontSize: '0.75rem' }}
          >
            📋 Report 1 →
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => onNavigate('report2')}
            sx={{ borderRadius: 2, fontSize: '0.75rem' }}
          >
            📋 Report 2 →
          </Button>
        </Box>
      </Box>

      {/* Section Label */}
      <Typography variant="overline" sx={{ color: 'text.disabled', display: 'block', mb: 1.5 }}>
        Active Projects — 6 of 8
      </Typography>

      {/* Project Cards */}
      <Grid container spacing={1.75} sx={{ mb: 3 }}>
        {projects.map((project) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.name}>
            <Card sx={{ p: 2.25, height: '100%', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
                <Typography sx={{ fontSize: '13.5px', fontWeight: 500, color: 'text.primary', lineHeight: 1.35 }}>
                  {project.name}
                </Typography>
                <Chip label={project.status} color={project.color} size="small" />
              </Box>

              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.875 }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Progress
                  </Typography>
                  <Typography variant="caption" sx={{ fontWeight: 500, color: 'text.primary' }}>
                    {project.progress}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={project.progress}
                  color={project.color}
                  sx={{ bgcolor: 'action.hover' }}
                />
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.disabled', display: 'block' }}>
                    Lead
                  </Typography>
                  <Typography sx={{ fontSize: '0.8125rem', color: 'text.primary' }}>{project.lead}</Typography>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="caption" sx={{ color: 'text.disabled', display: 'block' }}>
                    Due
                  </Typography>
                  <Typography sx={{ fontSize: '0.8125rem', color: 'text.primary' }}>{project.due}</Typography>
                </Box>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Team Capacity Table */}
      <Typography variant="overline" sx={{ color: 'text.disabled', display: 'block', mb: 1.5 }}>
        Team Capacity — Department Overview
      </Typography>

      <TableContainer component={Paper} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', mb: 2.5 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Department</TableCell>
              <TableCell align="right">Headcount</TableCell>
              <TableCell align="right">Tasks Assigned</TableCell>
              <TableCell sx={{ minWidth: 160 }}>Utilisation</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {teamData.map((row) => (
              <TableRow key={row.dept}>
                <TableCell sx={{ fontWeight: 500 }}>{row.dept}</TableCell>
                <TableCell align="right">{row.headcount}</TableCell>
                <TableCell align="right">{row.tasks} tasks</TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LinearProgress
                      variant="determinate"
                      value={row.utilisation}
                      color={row.chipColor}
                      sx={{ flex: 1, bgcolor: 'action.hover' }}
                    />
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 500,
                        color: 'text.secondary',
                        minWidth: 32,
                        textAlign: 'right',
                      }}
                    >
                      {row.utilisation}%
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Jump to Reports */}
      <Grid container spacing={1.75}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            onClick={() => onNavigate('report1')}
            sx={{
              p: 3,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: 1.5,
              transition: 'border-color 0.15s, background-color 0.15s',
              '&:hover': { borderColor: 'primary.main', bgcolor: 'action.selected' },
            }}
          >
            <Typography sx={{ fontSize: 26 }}>📋</Typography>
            <Box>
              <Typography sx={{ fontSize: '0.9375rem', fontWeight: 500, color: 'text.primary', mb: 0.5 }}>
                Report 1
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Employee dataset · 210 records · All 25 URM features active
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 500 }}>
              Open Report →
            </Typography>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            onClick={() => onNavigate('report2')}
            sx={{
              p: 3,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: 1.5,
              transition: 'border-color 0.15s, background-color 0.15s',
              '&:hover': { borderColor: 'primary.main', bgcolor: 'action.selected' },
            }}
          >
            <Typography sx={{ fontSize: 26 }}>📋</Typography>
            <Box>
              <Typography sx={{ fontSize: '0.9375rem', fontWeight: 500, color: 'text.primary', mb: 0.5 }}>
                Report 2
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Task dataset · 210 records · All 25 URM features active
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 500 }}>
              Open Report →
            </Typography>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
