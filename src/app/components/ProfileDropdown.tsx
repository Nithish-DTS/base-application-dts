import React from 'react';
import { Popover, Paper, Box, Avatar, Typography, List, ListItemButton, ListItemIcon, ListItemText, Divider } from '@mui/material';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import { useAppSettings } from '../context/AppSettingsContext';
import { PageId } from '../types/pages';

interface ProfileDropdownProps {
  anchor: HTMLElement | null;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export function ProfileDropdown({ anchor, onClose, onNavigate }: ProfileDropdownProps) {
  const { settings } = useAppSettings();

  const handleAccountSettings = () => {
    onNavigate('settings');
    onClose();
  };

  return (
    <Popover
      open={Boolean(anchor)}
      anchorEl={anchor}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      sx={{ mt: 1 }}
      PaperProps={{
        sx: {
          minWidth: 224,
          borderRadius: 2.5,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          boxShadow: 'none',
        },
      }}
    >
      {/* Top section - User info */}
      <Box
        sx={{
          p: 1.75,
          borderBottom: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
        }}
      >
        <Avatar
          sx={{
            width: 38,
            height: 38,
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          {settings.userInitials}
        </Avatar>
        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              fontSize: 13.5,
              fontWeight: 500,
              color: 'text.primary',
              lineHeight: 1.3,
            }}
          >
            {settings.userName}
          </Typography>
          <Typography
            sx={{
              fontSize: 12,
              color: 'text.secondary',
              mt: 0.5,
              lineHeight: 1.2,
            }}
          >
            {settings.userRole}
          </Typography>
        </Box>
      </Box>

      {/* Menu items */}
      <List dense sx={{ py: 0.75, px: 0.75 }}>
        <ListItemButton
          onClick={handleAccountSettings}
          sx={{
            borderRadius: 1.5,
            '&:hover': {
              bgcolor: 'action.hover',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 36 }}>
            <AccountCircleOutlinedIcon fontSize="small" sx={{ color: 'text.secondary' }} />
          </ListItemIcon>
          <ListItemText
            primary="Account Settings"
            primaryTypographyProps={{
              fontSize: 13,
              color: 'text.primary',
            }}
          />
        </ListItemButton>

        <Divider sx={{ my: 0.75 }} />

        <ListItemButton
          onClick={onClose}
          sx={{
            borderRadius: 1.5,
            '&:hover': {
              bgcolor: 'action.hover',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 36 }}>
            <LogoutOutlinedIcon fontSize="small" sx={{ color: 'error.main' }} />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            primaryTypographyProps={{
              fontSize: 13,
              color: 'error.main',
            }}
          />
        </ListItemButton>
      </List>
    </Popover>
  );
}
