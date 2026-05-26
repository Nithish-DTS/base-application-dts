import React from 'react';
import { Box, Typography, Alert, Card, Button, Chip, Avatar, Grid } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import { BarChart, Bar, XAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useTheme } from '@mui/material/styles';
import { useAppSettings } from '../context/AppSettingsContext';
import { PageId } from '../types/pages';

interface DashboardProps {
  onNavigate: (page: PageId) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const theme = useTheme();
  const { settings, updateSettings } = useAppSettings();
  const isDark = theme.palette.mode === 'dark';

  const kpiData = [
    { label: 'Total Records', value: '420', trend: '+24', up: true, icon: 'Storage' },
    { label: 'Active Projects', value: '8', trend: '+2', up: true, icon: 'FolderOpen' },
    { label: 'Tasks In Progress', value: '48', trend: '−5', up: false, icon: 'Assignment' },
    { label: 'Completion Rate', value: '73%', trend: '+4%', up: true, icon: 'CheckCircle' },
  ];

  const activityData = [
    { month: 'Jul', completed: 28, inProgress: 18, onHold: 6 },
    { month: 'Aug', completed: 35, inProgress: 22, onHold: 4 },
    { month: 'Sep', completed: 31, inProgress: 25, onHold: 8 },
    { month: 'Oct', completed: 42, inProgress: 19, onHold: 5 },
    { month: 'Nov', completed: 38, inProgress: 28, onHold: 7 },
    { month: 'Dec', completed: 45, inProgress: 21, onHold: 3 },
  ];

  const deptData = [
    { id: 'dept-eng', name: 'Engineering', value: 40 },
    { id: 'dept-prod', name: 'Product', value: 35 },
    { id: 'dept-sales', name: 'Sales', value: 28 },
    { id: 'dept-hr', name: 'HR', value: 22 },
    { id: 'dept-others', name: 'Others', value: 85 },
  ];

  const deptColors = isDark
    ? ['#90caf9', '#81c995', '#fdd663', '#b39ddb', '#546e7a']
    : ['#0b57d0', '#137333', '#b06000', '#6f4ec5', '#5f6368'];

  const statusItems = [
    { label: '5 Critical', color: 'error' as const },
    { label: '12 On Hold', color: 'warning' as const },
    { label: '48 In Progress', color: 'info' as const },
    { label: '91 Completed', color: 'success' as const },
    { label: '54 Not Started', color: 'default' as const },
  ];

  const activityFeed = [
    { initials: 'PS', color: '#137333', name: 'Priya Sharma', action: 'completed', target: 'TASK-0003 — Performance Tuning', time: '2 min ago' },
    { initials: 'AP', color: '#0b57d0', name: 'Arun Pillai', action: 'started', target: 'TASK-0043 — KPI Definition', time: '18 min ago' },
    { initials: 'KR', color: '#b06000', name: 'Karthik Rao', action: 'put on hold', target: 'TASK-0067 — Rollback Plan', time: '1 hour ago' },
    { initials: 'SR', color: '#6f4ec5', name: 'Sneha Reddy', action: 'submitted for review', target: 'TASK-0008 — API Integration', time: '2 hours ago' },
  ];

  const totalEmployees = deptData.reduce((sum, item) => sum + item.value, 0);

  return (
    <Box sx={{ p:3 }}>
      {/* Announcement Banner */}
      {settings.showAnnouncementBanner && (
        <Alert
          severity="info"
          onClose={() => updateSettings({ showAnnouncementBanner: false })}
          sx={{ color:'text.disabled',bgcolor: 'background.paper', mb: 2.5, borderRadius: 2, '& .MuiAlert-message': { fontSize: '0.8125rem' } }}
        >
          <strong>OomniEye Digital Twin Platform v1.0</strong> — Powered by AllCad Services.
          Report 1 and Report 2 are live and fully interactive with all 25 features.
        </Alert>
      )}

      {/* Page Title Row */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 300, letterSpacing: '-0.02em', color: 'text.primary' }}>
            Dashboard
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            Welcome back, {settings.userName} · {new Date().toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </Typography>
        </Box>
        <Typography
          variant="caption"
          sx={{
            bgcolor: 'action.hover',
            color: 'text.disabled',
            px: 1.5,
            py: 0.5,
            borderRadius: 3,
            letterSpacing: '0.05em',
          }}
        >
          OomniEye DTP v1.0
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {kpiData.map((item, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.label}>
            <Card
              sx={{
                p: 3,
                height: '100%',
                position: 'relative',
                overflow: 'hidden',
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                '@keyframes fadeInUp': {
                  from: {
                    opacity: 0,
                    transform: 'translateY(20px)',
                  },
                  to: {
                    opacity: 1,
                    transform: 'translateY(0)',
                  },
                },
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  right: -12,
                  top: -12,
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  bgcolor: item.up ? 'success.light' : 'error.light',
                  opacity: 0.15,
                }}
              />
              <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>
                {item.label}
              </Typography>
              <Typography
                sx={{
                  fontSize: '2.25rem',
                  fontWeight: 300,
                  letterSpacing: '-0.03em',
                  color: 'text.primary',
                  lineHeight: 1,
                  mb: 1.5,
                }}
              >
                {item.value}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                {item.up ? (
                  <TrendingUpIcon sx={{ fontSize: 16, color: 'success.main' }} />
                ) : (
                  <TrendingDownIcon sx={{ fontSize: 16, color: 'error.main' }} />
                )}
                <Typography variant="caption" sx={{ color: item.up ? 'success.main' : 'error.main', fontWeight: 600 }}>
                  {item.trend} this month
                </Typography>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts Row */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {/* Bar Chart */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ p: 3 }}>
            <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block', mb: 2.5 }}>
              Monthly Activity Overview
            </Typography>
            <ResponsiveContainer width="100%" height={190}>
              <BarChart data={activityData} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 10.5, fill: theme.palette.text.disabled }}
                  stroke={theme.palette.divider}
                />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: theme.palette.background.paper,
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="completed" stackId="a" fill={theme.palette.primary.main} opacity={0.8} />
                <Bar dataKey="inProgress" stackId="a" fill={theme.palette.warning.main} opacity={0.8} />
                <Bar dataKey="onHold" stackId="a" fill={theme.palette.error.main} opacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
            <Box sx={{ display: 'flex', gap: 1.75, flexWrap: 'wrap', mt: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.625 }}>
                <Box sx={{ width: 10, height: 10, borderRadius: 0.25, bgcolor: 'primary.main', opacity: 0.8 }} />
                <Typography sx={{ fontSize: 11.5, color: 'text.secondary' }}>Completed</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.625 }}>
                <Box sx={{ width: 10, height: 10, borderRadius: 0.25, bgcolor: 'warning.main', opacity: 0.8 }} />
                <Typography sx={{ fontSize: 11.5, color: 'text.secondary' }}>In Progress</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.625 }}>
                <Box sx={{ width: 10, height: 10, borderRadius: 0.25, bgcolor: 'error.main', opacity: 0.8 }} />
                <Typography sx={{ fontSize: 11.5, color: 'text.secondary' }}>On Hold</Typography>
              </Box>
            </Box>
          </Card>
        </Grid>

        {/* Donut Chart */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>
              Department Breakdown
            </Typography>
            <Box sx={{ position: 'relative', width: 120, height: 120, margin: '8px auto 14px' }}>
              <PieChart width={120} height={120}>
                <Pie
                  data={deptData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={2}
                  isAnimationActive={false}
                >
                  {deptData.map((entry) => (
                    <Cell key={entry.id} fill={deptColors[deptData.indexOf(entry)]} />
                  ))}
                </Pie>
              </PieChart>
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Typography
                  sx={{
                    fontSize: 22,
                    fontWeight: 300,
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                    color: 'text.primary',
                  }}
                >
                  {totalEmployees}
                </Typography>
                <Typography sx={{ fontSize: 11, color: 'text.secondary' }}>Employees</Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.875, mt: 1 }}>
              {deptData.map((item, index) => (
                <Box key={item.name} sx={{ display: 'flex', alignItems: 'center', gap: 0.625 }}>
                  <Box sx={{ width: 10, height: 10, borderRadius: 0.25, bgcolor: deptColors[index], flexShrink: 0 }} />
                  <Typography sx={{ fontSize: 11.5, color: 'text.secondary', flex: 1 }}>{item.name}</Typography>
                  <Typography sx={{ fontSize: 11.5, color: 'text.primary', fontWeight: 500 }}>
                    {item.value}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* Bottom Row */}
      <Grid container spacing={2.5}>
        {/* Task Status */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ p: 3 }}>
            <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block', mb: 2.5 }}>
              Task Status Overview
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.875, mt: 1.5 }}>
              {statusItems.map((item) => (
                <Chip key={item.label} label={item.label} size="small" color={item.color} />
              ))}
            </Box>
            <Typography variant="caption" sx={{ color: 'text.disabled', display: 'block', mb: 1.5, mt: 1.5 }}>
              Navigate to reports to filter by status
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                size="small"
                variant="outlined"
                onClick={() => onNavigate('report1')}
                sx={{ borderRadius: 2, fontSize: '0.75rem' }}
              >
                📋 Report 1
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() => onNavigate('report2')}
                sx={{ borderRadius: 2, fontSize: '0.75rem' }}
              >
                📋 Report 2
              </Button>
            </Box>
          </Card>
        </Grid>

        {/* Recent Activity */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ p: 3 }}>
            <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block', mb: 2.5 }}>
              Recent Activity
            </Typography>
            {activityFeed.map((item, index) => (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 1.25,
                  py: 1.125,
                  borderBottom: index < activityFeed.length - 1 ? '1px solid' : 'none',
                  borderColor: 'divider',
                  '&:last-child': { pb: 0 },
                }}
              >
                <Avatar
                  sx={{
                    width: 28,
                    height: 28,
                    bgcolor: item.color,
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {item.initials}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ color: 'text.primary' }}>
                    <strong>{item.name}</strong> {item.action} {item.target}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                    {item.time}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
