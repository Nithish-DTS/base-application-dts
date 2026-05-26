import React, { useState } from 'react';
import {
  Box,
  Typography,
  Breadcrumbs,
  Link as MuiLink,
  Button,
  Card,
  Grid,
  List,
  ListItemButton,
  ListItemText,
  TextField,
  Switch,
  FormControlLabel,
  Avatar,
  Snackbar,
  Alert,
  Paper,
} from '@mui/material';
import { useAppSettings, MenuLabels, defaultSettings } from '../context/AppSettingsContext';
import { useTheme as useEngineTheme } from '@nithishdts001/theme-engine';
import { useTheme } from '@mui/material/styles';
import { PageId } from '../types/pages';

interface SettingsProps {
  onNavigate: (page: PageId) => void;
}

type SectionId = 'identity' | 'profile' | 'menuLabels' | 'footer' | 'preferences';

export function Settings({ onNavigate }: SettingsProps) {
  const { settings, updateSettings, updateMenuLabel } = useAppSettings();
  const { currentTheme, selectTheme, availableThemes } = useEngineTheme();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const currentThemeName = currentTheme?.name ?? 'Unknown Theme';

  const toggleTheme = () => {
    const isCurrentlyDark = theme.palette.mode === 'dark';
    if (isCurrentlyDark) {
      const light = availableThemes.find(
        (t) => t.id === 'oomni-professional-light' || t.name === 'Professional Light'
      );
      if (light) selectTheme(light.id);
    } else {
      const dark = availableThemes.find(
        (t) => t.id === 'oomni-professional-dark' || t.name === 'Professional Dark'
      );
      if (dark) selectTheme(dark.id);
    }
  };

  const [selectedNav, setSelectedNav] = useState<SectionId>('identity');
  const [localSettings, setLocalSettings] = useState({ ...settings });
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleChange = (key: keyof typeof settings, value: string | boolean) => {
    setLocalSettings((prev) => ({ ...prev, [key]: value }));
    updateSettings({ [key]: value });
  };

  const handleMenuLabel = (key: keyof MenuLabels, value: string) => {
    const updated = { ...localSettings.menuLabels, [key]: value };
    setLocalSettings((prev) => ({ ...prev, menuLabels: updated }));
    updateMenuLabel(key, value);
  };

  const handleReset = () => {
    const defaults = defaultSettings;
    setLocalSettings({ ...defaults });
    updateSettings(defaults);
    Object.keys(defaults.menuLabels).forEach((k) =>
      updateMenuLabel(k as keyof MenuLabels, defaults.menuLabels[k as keyof MenuLabels])
    );
  };

  const navItems = [
    { id: 'identity' as SectionId, icon: '⚙️', label: 'App Identity' },
    { id: 'profile' as SectionId, icon: '👤', label: 'User Profile' },
    { id: 'menuLabels' as SectionId, icon: '📋', label: 'Menu Labels' },
    { id: 'footer' as SectionId, icon: '📄', label: 'Footer' },
    { id: 'preferences' as SectionId, icon: '🔔', label: 'Preferences' },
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
        <Typography sx={{ fontSize: '0.8125rem', color: 'text.primary' }}>Settings</Typography>
      </Breadcrumbs>

      {/* Page Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 300, letterSpacing: '-0.02em', color: 'text.primary' }}>
          Settings
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
          Configure application identity, user profile, menu labels, footer, and preferences
        </Typography>
      </Box>

      {/* Two-column layout */}
      <Grid container spacing={2.5}>
        {/* Left Nav */}
        <Grid size={{ xs: 12, md: 3 }}>
          <Paper variant="outlined" sx={{ borderRadius: 3, overflow: 'hidden' }}>
            <List sx={{ p: 0.75 }}>
              {navItems.map((item) => (
                <ListItemButton
                  key={item.id}
                  selected={selectedNav === item.id}
                  onClick={() => setSelectedNav(item.id)}
                  sx={{
                    borderRadius: 2,
                    mb: 0.5,
                    '&.Mui-selected': {
                      bgcolor: 'action.selected',
                      color: 'primary.main',
                    },
                    '&:last-child': { mb: 0 },
                  }}
                >
                  <Box component="span" sx={{ mr: 1.5, fontSize: 18 }}>
                    {item.icon}
                  </Box>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: 13.5,
                      fontWeight: selectedNav === item.id ? 500 : 400,
                    }}
                  />
                </ListItemButton>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Right Content */}
        <Grid size={{ xs: 12, md: 9 }}>
          <Card sx={{ p: 3 }}>
            {/* Section 1 — App Identity */}
            {selectedNav === 'identity' && (
              <Box>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 500 }}>
                  App Identity
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                  <TextField
                    label="Application Name"
                    value={localSettings.appName}
                    onChange={(e) => handleChange('appName', e.target.value)}
                    fullWidth
                    size="small"
                    helperText="Shown in header and browser title"
                  />
                  <TextField
                    label="Company Name"
                    value={localSettings.companyName}
                    onChange={(e) => handleChange('companyName', e.target.value)}
                    fullWidth
                    size="small"
                    helperText="Displayed in header center section"
                  />
                </Box>
              </Box>
            )}

            {/* Section 2 — User Profile */}
            {selectedNav === 'profile' && (
              <Box>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 500 }}>
                  User Profile
                </Typography>
                {/* Live preview */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    p: 2,
                    mb: 3,
                    borderRadius: 2,
                    bgcolor: 'action.selected',
                  }}
                >
                  <Avatar
                    sx={{
                      width: 44,
                      height: 44,
                      bgcolor: 'primary.main',
                      color: 'primary.contrastText',
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    {localSettings.userInitials}
                  </Avatar>
                  <Box>
                    <Typography sx={{ fontSize: 14, fontWeight: 500, color: 'text.primary' }}>
                      {localSettings.userName}
                    </Typography>
                    <Typography sx={{ fontSize: 12.5, color: 'text.secondary' }}>
                      {localSettings.userRole}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                  <TextField
                    label="Full Name"
                    value={localSettings.userName}
                    onChange={(e) => handleChange('userName', e.target.value)}
                    fullWidth
                    size="small"
                    helperText="Your full name (shown in header dropdown)"
                  />
                  <TextField
                    label="Role / Designation"
                    value={localSettings.userRole}
                    onChange={(e) => handleChange('userRole', e.target.value)}
                    fullWidth
                    size="small"
                    helperText="Your job title or role"
                  />
                  <TextField
                    label="Avatar Initials"
                    value={localSettings.userInitials}
                    onChange={(e) => handleChange('userInitials', e.target.value.toUpperCase().slice(0, 2))}
                    inputProps={{ maxLength: 2 }}
                    sx={{ width: 100 }}
                    size="small"
                    helperText="2 characters max"
                  />
                </Box>
              </Box>
            )}

            {/* Section 3 — Menu Labels */}
            {selectedNav === 'menuLabels' && (
              <Box>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 500 }}>
                  Menu Labels
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.disabled', display: 'block', mb: 2 }}>
                  Changes appear in sidebar immediately
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {Object.keys(localSettings.menuLabels).map((key) => (
                    <Box key={key} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Typography sx={{ fontSize: 12, color: 'text.secondary', minWidth: 160 }}>
                        {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                      </Typography>
                      <TextField
                        value={localSettings.menuLabels[key as keyof MenuLabels]}
                        onChange={(e) => handleMenuLabel(key as keyof MenuLabels, e.target.value)}
                        fullWidth
                        size="small"
                      />
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            {/* Section 4 — Footer */}
            {selectedNav === 'footer' && (
              <Box>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 500 }}>
                  Footer
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                  <TextField
                    label="Copyright Text"
                    value={localSettings.footerCopyright}
                    onChange={(e) => handleChange('footerCopyright', e.target.value)}
                    fullWidth
                    size="small"
                    multiline
                    rows={2}
                    helperText="Displayed in footer center"
                  />
                  <TextField
                    label="Powered By Text"
                    value={localSettings.footerPoweredBy}
                    onChange={(e) => handleChange('footerPoweredBy', e.target.value)}
                    fullWidth
                    size="small"
                    helperText="Shown in footer right section"
                  />
                </Box>
              </Box>
            )}

            {/* Section 5 — Preferences */}
            {selectedNav === 'preferences' && (
              <Box>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 500 }}>
                  Preferences
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={localSettings.showNotificationBadge}
                        onChange={(e) => handleChange('showNotificationBadge', e.target.checked)}
                      />
                    }
                    label="Show notification badge"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={localSettings.showAnnouncementBanner}
                        onChange={(e) => handleChange('showAnnouncementBanner', e.target.checked)}
                      />
                    }
                    label="Show announcement banner"
                  />
                  <Box>
                    <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>
                      Current theme: <strong>{currentThemeName}</strong>
                    </Typography>
                    <Button variant="outlined" size="small" onClick={toggleTheme} sx={{ borderRadius: 2 }}>
                      Toggle Theme
                    </Button>
                  </Box>
                </Box>
              </Box>
            )}

            {/* Save Row */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 1.25,
                mt: 3,
                pt: 2,
                borderTop: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Button variant="outlined" sx={{ borderRadius: 2 }} onClick={handleReset}>
                Reset to defaults
              </Button>
              <Button variant="contained" disableElevation sx={{ borderRadius: 2 }} onClick={() => setSnackbarOpen(true)}>
                Save changes
              </Button>
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setSnackbarOpen(false)} sx={{ borderRadius: 2 }}>
          Settings saved successfully
        </Alert>
      </Snackbar>
    </Box>
  );
}
