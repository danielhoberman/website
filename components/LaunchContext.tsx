'use client';

import { createContext, useContext, useState, ReactNode, useCallback } from 'react';

interface LaunchContextType {
  shouldLaunch: boolean;
  timeRemaining: number; // Total seconds remaining
  triggerLaunch: () => void;
  resetLaunch: () => void;
  updateTimeRemaining: (seconds: number) => void;
}

const LaunchContext = createContext<LaunchContextType | undefined>(undefined);

export function LaunchProvider({ children }: { children: ReactNode }) {
  const [shouldLaunch, setShouldLaunch] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(120); // 2 minutes default

  const triggerLaunch = useCallback(() => {
    setShouldLaunch(true);
  }, []);

  const resetLaunch = useCallback(() => {
    setShouldLaunch(false);
    setTimeRemaining(120);
  }, []);

  const updateTimeRemaining = useCallback((seconds: number) => {
    setTimeRemaining(seconds);
  }, []);

  return (
    <LaunchContext.Provider value={{ shouldLaunch, timeRemaining, triggerLaunch, resetLaunch, updateTimeRemaining }}>
      {children}
    </LaunchContext.Provider>
  );
}

export function useLaunch() {
  const context = useContext(LaunchContext);
  if (context === undefined) {
    throw new Error('useLaunch must be used within a LaunchProvider');
  }
  return context;
}

