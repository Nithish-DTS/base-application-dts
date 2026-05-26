import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface MenuLabels {
  dashboard: string;
  operations: string;
  report1: string;
  report2: string;
  themeEngine: string;
  settings: string;
}

export interface AppSettings {
  appName: string;
  companyName: string;
  footerCopyright: string;
  footerPoweredBy: string;
  userName: string;
  userRole: string;
  userInitials: string;
  menuLabels: MenuLabels;
  showNotificationBadge: boolean;
  showAnnouncementBanner: boolean;
}

interface AppSettingsContextType {
  settings: AppSettings;
  updateSettings: (partial: Partial<AppSettings>) => void;
  updateMenuLabel: (key: keyof MenuLabels, value: string) => void;
}

const defaultSettings: AppSettings = {
  appName: 'Base Presentation Platform',
  companyName: 'OomniEye Digital Twin Solutions',
  footerCopyright: '© 2025 OomniEye Digital Twin Solutions. All Rights Reserved.',
  footerPoweredBy: 'Powered by AllCad Services',
  userName: 'Nithish S',
  userRole: 'UX/UI Engineer',
  userInitials: 'NS',
  menuLabels: {
    dashboard: 'Dashboard',
    operations: 'Operations',
    report1: 'Report 1',
    report2: 'Report 2',
    themeEngine: 'Theme Engine',
    settings: 'Settings',
  },
  showNotificationBadge: true,
  showAnnouncementBanner: true,
};

const AppSettingsCtx = createContext<AppSettingsContextType>({
  settings: defaultSettings,
  updateSettings: () => {},
  updateMenuLabel: () => {},
});

export const useAppSettings = () => useContext(AppSettingsCtx);

export function AppSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);

  const updateSettings = (partial: Partial<AppSettings>) =>
    setSettings(prev => ({ ...prev, ...partial }));

  const updateMenuLabel = (key: keyof MenuLabels, value: string) =>
    setSettings(prev => ({
      ...prev,
      menuLabels: { ...prev.menuLabels, [key]: value },
    }));

  return (
    <AppSettingsCtx.Provider value={{ settings, updateSettings, updateMenuLabel }}>
      {children}
    </AppSettingsCtx.Provider>
  );
}

export { defaultSettings };
