// DEPRECATED: Theme tokens are now sourced from @nithishdts001/theme-engine
// This file is retained for reference and will be removed in a later prompt.

import { createTheme, alpha } from '@mui/material/styles';

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#0b57d0', dark: '#0842a0', light: '#4a8df6', contrastText: '#ffffff' },
    secondary: { main: '#f9ab00', light: '#ffd54f' },
    background: {
      default: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      paper: alpha('#ffffff', 0.7),
    },
    text: { primary: '#1f1f1f', secondary: '#444746', disabled: '#80868b' },
    divider: alpha('#000000', 0.08),
    action: {
      hover: alpha('#0b57d0', 0.05),
      selected: alpha('#0b57d0', 0.12),
    },
    success: { main: '#137333', light: alpha('#137333', 0.1) },
    warning: { main: '#b06000', light: alpha('#b06000', 0.1) },
    error: { main: '#c5221f', light: alpha('#c5221f', 0.1) },
    info: { main: '#0b57d0', light: alpha('#0b57d0', 0.1) },
  },
  typography: {
    fontFamily: '"DM Sans", "Google Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    h1: { fontSize: '2rem', fontWeight: 300, letterSpacing: '-0.025em' },
    h2: { fontSize: '1.5rem', fontWeight: 300, letterSpacing: '-0.02em' },
    h3: { fontSize: '1.25rem', fontWeight: 400, letterSpacing: '-0.015em' },
    h4: { fontSize: '1.125rem', fontWeight: 400, letterSpacing: '-0.01em' },
    h5: { fontSize: '1rem', fontWeight: 400, letterSpacing: '-0.01em' },
    h6: { fontSize: '0.875rem', fontWeight: 500 },
    body1: { fontSize: '0.875rem', lineHeight: 1.6 },
    body2: { fontSize: '0.8125rem', lineHeight: 1.55 },
    caption: { fontSize: '0.75rem' },
    overline: { fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' },
  },
  shape: { borderRadius: 12 },
  shadows: [
    'none',
    `0px 2px 4px ${alpha('#000000', 0.04)}`,
    `0px 4px 8px ${alpha('#000000', 0.06)}`,
    `0px 6px 12px ${alpha('#000000', 0.08)}`,
    `0px 8px 16px ${alpha('#000000', 0.1)}`,
    `0px 10px 20px ${alpha('#000000', 0.12)}`,
    `0px 12px 24px ${alpha('#000000', 0.14)}`,
    `0px 14px 28px ${alpha('#000000', 0.16)}`,
    `0px 16px 32px ${alpha('#000000', 0.18)}`,
    `0px 18px 36px ${alpha('#000000', 0.2)}`,
    `0px 20px 40px ${alpha('#000000', 0.22)}`,
    `0px 22px 44px ${alpha('#000000', 0.24)}`,
    `0px 24px 48px ${alpha('#000000', 0.26)}`,
    `0px 26px 52px ${alpha('#000000', 0.28)}`,
    `0px 28px 56px ${alpha('#000000', 0.3)}`,
    `0px 30px 60px ${alpha('#000000', 0.32)}`,
    `0px 32px 64px ${alpha('#000000', 0.34)}`,
    `0px 34px 68px ${alpha('#000000', 0.36)}`,
    `0px 36px 72px ${alpha('#000000', 0.38)}`,
    `0px 38px 76px ${alpha('#000000', 0.4)}`,
    `0px 40px 80px ${alpha('#000000', 0.42)}`,
    `0px 42px 84px ${alpha('#000000', 0.44)}`,
    `0px 44px 88px ${alpha('#000000', 0.46)}`,
    `0px 46px 92px ${alpha('#000000', 0.48)}`,
    `0px 48px 96px ${alpha('#000000', 0.5)}`,
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          backgroundAttachment: 'fixed',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
          borderRadius: 10,
          fontSize: '0.8125rem',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        contained: ({ theme }) => ({
          boxShadow: `0px 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
          '&:hover': {
            boxShadow: `0px 6px 16px ${alpha(theme.palette.primary.main, 0.4)}`,
            transform: 'translateY(-1px)',
          },
        }),
        outlined: {
          borderWidth: 1.5,
          '&:hover': {
            borderWidth: 1.5,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 16,
          backdropFilter: 'blur(20px)',
          backgroundColor: alpha('#ffffff', 0.7),
          border: `1px solid ${alpha('#ffffff', 0.3)}`,
          boxShadow: `0px 8px 32px ${alpha('#000000', 0.08)}`,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: `0px 12px 48px ${alpha('#000000', 0.12)}`,
            transform: 'translateY(-2px)',
          },
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundImage: 'none',
          backdropFilter: 'blur(20px)',
          backgroundColor: alpha('#ffffff', 0.7),
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
          fontSize: '0.75rem',
          backdropFilter: 'blur(10px)',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: alpha('#000000', 0.06),
          padding: '12px 16px',
          transition: 'background-color 0.2s ease',
        },
        head: {
          fontWeight: 600,
          fontSize: '0.6875rem',
          letterSpacing: '0.07em',
          textTransform: 'uppercase',
          color: '#444746',
          backgroundColor: alpha('#0b57d0', 0.05),
          backdropFilter: 'blur(10px)',
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: ({ theme }) => ({
          transition: 'background-color 0.2s ease',
          '&:hover': {
            backgroundColor: alpha(theme.palette.primary.main, 0.04),
          },
          '&:last-child td': { borderBottom: 0 },
        }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 10,
          fontSize: '0.875rem',
          backdropFilter: 'blur(10px)',
          backgroundColor: alpha('#ffffff', 0.5),
          transition: 'all 0.2s ease',
          '&:hover': {
            backgroundColor: alpha('#ffffff', 0.7),
          },
          '&.Mui-focused': {
            backgroundColor: alpha('#ffffff', 0.9),
          },
        }),
      },
    },
    MuiInputLabel: {
      styleOverrides: { root: { fontSize: '0.875rem' } },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          height: 6,
          backgroundColor: alpha('#000000', 0.05),
        },
      },
    },
    MuiDivider: {
      styleOverrides: { root: { borderColor: alpha('#000000', 0.08) } },
    },
    MuiBreadcrumbs: {
      styleOverrides: { root: { fontSize: '0.8125rem' } },
    },
    MuiAlert: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 12,
          fontSize: '0.8125rem',
          backdropFilter: 'blur(10px)',
        }),
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: ({ theme }) => ({
          backdropFilter: 'blur(20px)',
          backgroundColor: alpha('#ffffff', 0.8),
          boxShadow: `0px 2px 12px ${alpha('#000000', 0.06)}`,
        }),
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: ({ theme }) => ({
          backdropFilter: 'blur(20px)',
          backgroundColor: alpha('#ffffff', 0.85),
          borderColor: alpha('#000000', 0.08),
        }),
      },
    },
  },
});
