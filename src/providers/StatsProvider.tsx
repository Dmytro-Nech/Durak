import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { defaultStats, loadStats, resetStats, saveStats } from '@/storage/stats';
import { Stats } from '@/types/settings';

type StatsContextValue = {
  stats: Stats;
  loading: boolean;
  recordResult: (result: 'win' | 'loss') => Promise<void>;
  clear: () => Promise<void>;
};

const StatsContext = createContext<StatsContextValue | undefined>(undefined);

export const StatsProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [statsState, setStatsState] = useState<Stats>(defaultStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      const loaded = await loadStats();
      setStatsState(loaded);
      setLoading(false);
    };
    bootstrap();
  }, []);

  const persistStats = useCallback(async (next: Stats) => {
    setStatsState(next);
    await saveStats(next);
  }, []);

  const recordResult = useCallback(
    async (result: 'win' | 'loss') => {
      const updated: Stats = {
        gamesPlayed: statsState.gamesPlayed + 1,
        wins: statsState.wins + (result === 'win' ? 1 : 0),
        losses: statsState.losses + (result === 'loss' ? 1 : 0),
      };
      await persistStats(updated);
    },
    [persistStats, statsState],
  );

  const clear = useCallback(async () => {
    const cleared = await resetStats();
    setStatsState(cleared);
  }, []);

  const value = useMemo(
    (): StatsContextValue => ({ stats: statsState, loading, recordResult, clear }),
    [clear, loading, recordResult, statsState],
  );

  return <StatsContext.Provider value={value}>{children}</StatsContext.Provider>;
};

export const useStats = () => {
  const context = useContext(StatsContext);
  if (!context) {
    throw new Error('useStats must be used within StatsProvider');
  }
  return context;
};
