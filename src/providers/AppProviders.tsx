import React from 'react';

import { SettingsProvider } from '@/providers/SettingsProvider';
import { StatsProvider } from '@/providers/StatsProvider';

export const AppProviders: React.FC<React.PropsWithChildren> = ({ children }) => (
  <SettingsProvider>
    <StatsProvider>{children}</StatsProvider>
  </SettingsProvider>
);
