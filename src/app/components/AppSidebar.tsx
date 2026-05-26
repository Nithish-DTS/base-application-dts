import React from 'react';
import { Drawer, Box, List, ListItemButton, ListItemIcon, ListItemText, Tooltip, Button } from '@mui/material';
import GridViewRoundedIcon from '@mui/icons-material/GridViewRounded';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import AssessmentRoundedIcon from '@mui/icons-material/AssessmentRounded';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import ColorLensRoundedIcon from '@mui/icons-material/ColorLensRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useAppSettings } from '../context/AppSettingsContext';
import { PageId } from '../types/pages';

interface AppSidebarProps {
  isOpen: boolean;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onClose: () => void;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

interface MenuItem {
  id: PageId;
  icon: React.ReactElement;
  label: string;
}

export function AppSidebar({ isOpen, isExpanded, onToggleExpand, onClose, activePage, onNavigate }: AppSidebarProps) {
  const { settings } = useAppSettings();

  const menuItems: MenuItem[] = [
    { id: 'dashboard', icon: <GridViewRoundedIcon fontSize="small" />, label: settings.menuLabels.dashboard },
    { id: 'operations', icon: <AccountTreeRoundedIcon fontSize="small" />, label: settings.menuLabels.operations },
    { id: 'report1', icon: <AssessmentRoundedIcon fontSize="small" />, label: settings.menuLabels.report1 },
    { id: 'report2', icon: <BarChartRoundedIcon fontSize="small" />, label: settings.menuLabels.report2 },
    { id: 'themeEngine', icon: <ColorLensRoundedIcon fontSize="small" />, label: settings.menuLabels.themeEngine },
    { id: 'settings', icon: <TuneRoundedIcon fontSize="small" />, label: settings.menuLabels.settings },
  ];

  const sidebarWidth = isExpanded ? 200 : 64;

  return (
    <Drawer
      variant="temporary"
      open={isOpen}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: sidebarWidth,
          top: 64,
          height: 'calc(100% - 64px)',
          bgcolor: 'background.paper',
          borderRight: '1px solid',
          borderColor: 'divider',
          transition: 'width 200ms cubic-bezier(0.4, 0, 0.2, 1)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: (theme) => theme.shadows[8],
        },
      }}
    >
      <List sx={{ flex: 1, p: 0.75 }}>
        {menuItems.map((item) => {
          const isActive = activePage === item.id;
          const menuButton = (
            <ListItemButton
              key={item.id}
              selected={isActive}
              onClick={() => onNavigate(item.id)}
              sx={{
                height: 40,
                borderRadius: 2,
                margin: '2px 6px',
                px: 1,
                gap: 1.125,
                '&.Mui-selected': {
                  bgcolor: 'action.selected',
                  color: 'primary.main',
                  fontWeight: 500,
                  borderLeft: '3px solid',
                  borderLeftColor: 'primary.main',
                  pl: '5px',
                },
                '&:hover': {
                  bgcolor: 'action.hover',
                },
                color: 'text.secondary',
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 'auto',
                  width: 20,
                  height: 20,
                  color: 'inherit',
                }}
              >
                {item.icon}
              </ListItemIcon>
              {isExpanded && (
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: 13,
                    fontWeight: isActive ? 500 : 400,
                    noWrap: true,
                  }}
                />
              )}
            </ListItemButton>
          );

          return isExpanded ? (
            menuButton
          ) : (
            <Tooltip key={item.id} title={item.label} placement="right">
              {menuButton}
            </Tooltip>
          );
        })}
      </List>

      <Box
        sx={{
          borderTop: '1px solid',
          borderColor: 'divider',
          p: '6px 6px 10px',
        }}
      >
        <Button
          onClick={onToggleExpand}
          fullWidth
          sx={{
            height: 38,
            borderRadius: 2,
            color: 'text.disabled',
            justifyContent: isExpanded ? 'space-between' : 'center',
            px: isExpanded ? 1.5 : 0,
            minWidth: 0,
            '&:hover': {
              bgcolor: 'action.hover',
            },
          }}
        >
          {isExpanded && (
            <Box component="span" sx={{ fontSize: 12 }}>
              Collapse
            </Box>
          )}
          {isExpanded ? <ChevronLeftIcon fontSize="small" /> : <ChevronRightIcon fontSize="small" />}
        </Button>
      </Box>
    </Drawer>
  );
}
