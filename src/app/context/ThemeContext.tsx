import React from 'react';
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useTheme as useEngineTheme } from '@nithishdts001/theme-engine';

interface AppThemeProviderProps {
  children: React.ReactNode;
}

export function AppThemeProvider({ children }: AppThemeProviderProps) {
  const { activeTokens } = useEngineTheme();

  // activeTokens is a NESTED object from the engine.
  // Safe accessors with fallbacks:
  const color = activeTokens?.color ?? {};
  const bg = activeTokens?.background ?? {};
  const text = activeTokens?.text ?? {};
  const font = activeTokens?.font ?? {};
  const radius = activeTokens?.radius ?? {};

  // Derive palette mode: dark themes use black/near-black backgrounds.
  // Light themes use #f5f5f5 or white.
  const bgDefault: string = bg.default ?? '#f5f5f5';
  const LIGHT_BG_PATTERNS = ['#f5f5f5', '#ffffff', '#fafafa', '#f0f2f5', '#f8f9fa', '#fcfcfc'];
  const isDark = !LIGHT_BG_PATTERNS.some(
    (light) => bgDefault.toLowerCase().startsWith(light)
  );

  // Parse radius value — engine stores as "8px", MUI needs a number
  const radiusMd = parseInt(radius.md ?? '8px', 10);

  const muiTheme = React.useMemo(() => createTheme({
    palette: {
      mode: isDark ? 'dark' : 'light',
      primary: {
        main: color.primary?.main ?? (isDark ? '#90caf9' : '#1976d2'),
        light: color.primary?.light,
        dark: color.primary?.dark,
        contrastText: color.primary?.contrast,
      },
      secondary: {
        main: color.secondary?.main ?? (isDark ? '#ce93d8' : '#9c27b0'),
        light: color.secondary?.light,
        dark: color.secondary?.dark,
        contrastText: color.secondary?.contrast,
      },
      success: {
        main: color.success?.main ?? '#2e7d32',
        light: color.success?.light,
        dark: color.success?.dark,
        contrastText: color.success?.contrast,
      },
      warning: {
        main: color.warning?.main ?? '#ed6c02',
        light: color.warning?.light,
        dark: color.warning?.dark,
        contrastText: color.warning?.contrast,
      },
      error: {
        main: color.error?.main ?? '#d32f2f',
        light: color.error?.light,
        dark: color.error?.dark,
        contrastText: color.error?.contrast,
      },
      info: {
        main: color.info?.main ?? '#0288d1',
        light: color.info?.light,
        dark: color.info?.dark,
        contrastText: color.info?.contrast,
      },
      background: {
        default: bgDefault,
        paper: bg.surface ?? (isDark ? '#0a0a0a' : '#ffffff'),
      },
      text: {
        primary: text.primary ?? (isDark ? '#ffffff' : 'rgba(0,0,0,0.87)'),
        secondary: text.secondary ?? (isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)'),
        disabled: text.disabled ?? (isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.38)'),
      },
    },
    shape: {
      borderRadius: isNaN(radiusMd) ? 8 : radiusMd,
    },
    typography: {
      fontFamily: font.family ?? '"Roboto", "Helvetica", "Arial", sans-serif',
    },
  }), [
    isDark,
    bgDefault,
    bg.surface,
    color.primary?.main,
    color.secondary?.main,
    color.success?.main,
    color.warning?.main,
    color.error?.main,
    color.info?.main,
    text.primary,
    text.secondary,
    font.family,
    radiusMd,
  ]);

  return (
    <MuiThemeProvider theme={muiTheme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}
