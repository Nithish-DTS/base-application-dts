import React, { useState } from 'react';
import { AppBar, Toolbar, IconButton, Box, Typography, Tooltip, Badge } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import { useTheme as useEngineTheme } from '@nithishdts001/theme-engine';
import { useAppSettings } from '../context/AppSettingsContext';
import { PageId } from '../types/pages';
import { ProfileDropdown } from './ProfileDropdown';

interface AppHeaderProps {
  onHamburgerClick: () => void;
  onNavigate: (page: PageId) => void;
}

export function AppHeader({ onHamburgerClick, onNavigate }: AppHeaderProps) {
  const { currentTheme, selectTheme, availableThemes } = useEngineTheme();
  const { settings } = useAppSettings();
  const [dropdownAnchor, setDropdownAnchor] = useState<HTMLElement | null>(null);

  // Determine if current theme is dark by checking background color
  const isAppDark =
    currentTheme?.tokens?.background?.default &&
    currentTheme.tokens.background.default !== '#f5f5f5' &&
    currentTheme.tokens.background.default !== '#ffffff' &&
    currentTheme.tokens.background.default !== '#fafafa';

  const handleDarkModeToggle = () => {
    const isCurrentlyDark =
      currentTheme?.tokens?.background?.default?.toLowerCase() !== '#f5f5f5' &&
      currentTheme?.tokens?.background?.default?.toLowerCase() !== '#ffffff' &&
      currentTheme?.tokens?.background?.default?.toLowerCase() !== '#fafafa';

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

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        height: 64,
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ height: 64, px: 2.25, gap: 1.25 }}>
        {/* Left section */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 220 }}>
          <Tooltip title="Menu">
            <IconButton
              onClick={onHamburgerClick}
              sx={{
                width: 28,
                height: 28,
                borderRadius: 0.875,
                display: 'flex',
                flexDirection: 'column',
                gap: 0.5625,
                alignItems: 'center',
                justifyContent: 'center',
                p: 0,
              }}
            >
              <Box
                component="span"
                sx={{
                  width: 16,
                  height: 1.5,
                  borderRadius: 2,
                  bgcolor: 'text.secondary',
                }}
              />
              <Box
                component="span"
                sx={{
                  width: 16,
                  height: 1.5,
                  borderRadius: 2,
                  bgcolor: 'text.secondary',
                }}
              />
              <Box
                component="span"
                sx={{
                  width: 16,
                  height: 1.5,
                  borderRadius: 2,
                  bgcolor: 'text.secondary',
                }}
              />
            </IconButton>
          </Tooltip>
          <Box
            sx={{
              width: 30,
              height: 30,
              borderRadius: 1,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '-0.01em',
            }}
          >
            OE
          </Box>
          <Typography
            sx={{
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: '-0.015em',
              color: 'text.primary',
            }}
          >
            OomniEye
          </Typography>
        </Box>

        {/* Center section */}
        <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <Typography
            sx={{
              fontSize: 20.5,
              fontWeight: 400,
              color: 'text.secondary',
              display: { xs: 'none', sm: 'block' },
            }}
          >
            {settings.companyName}
          </Typography>
        </Box>

        {/* Right section */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.375,
            minWidth: 220,
            justifyContent: 'flex-end',
          }}
        >
          <Tooltip title="Notifications">
            <IconButton
              sx={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                color: 'text.secondary',
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <Badge
                badgeContent=" "
                variant="dot"
                color="error"
                invisible={!settings.showNotificationBadge}
                sx={{
                  '& .MuiBadge-badge': {
                    width: 7,
                    height: 7,
                    minWidth: 7,
                    borderRadius: '50%',
                    border: '1.5px solid',
                    borderColor: 'background.paper',
                  },
                }}
              >
                <NotificationsOutlinedIcon sx={{ fontSize: 20 }} />
              </Badge>
            </IconButton>
          </Tooltip>
          <Tooltip title={isAppDark ? 'Light mode' : 'Dark mode'}>
            <IconButton
              onClick={handleDarkModeToggle}
              sx={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                color: 'text.secondary',
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              {isAppDark ? (
                <LightModeOutlinedIcon sx={{ fontSize: 20 }} />
              ) : (
                <DarkModeOutlinedIcon sx={{ fontSize: 20 }} />
              )}
            </IconButton>
          </Tooltip>
          <Tooltip title="Help">
            <IconButton
              sx={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                color: 'text.secondary',
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <HelpOutlineIcon sx={{ fontSize: 20 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title={`${settings.userName} (${settings.userRole})`}>
            <IconButton
              onClick={(e) => setDropdownAnchor(e.currentTarget)}
              sx={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                fontSize: 11.5,
                fontWeight: 700,
                ml: 0.375,
                '&:hover': { bgcolor: 'primary.dark' },
                border: dropdownAnchor ? '2px solid' : '2px solid transparent',
                borderColor: dropdownAnchor ? 'primary.main' : 'transparent',
              }}
            >
              {settings.userInitials}
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>

      <ProfileDropdown
        anchor={dropdownAnchor}
        onClose={() => setDropdownAnchor(null)}
        onNavigate={onNavigate}
      />
    </AppBar>
  );
}
