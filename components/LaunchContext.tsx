'use client';

import { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';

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
  const [timeRemaining, setTimeRemaining] = useState(600); // default 10 minutes

  // On mount, try to read countdown from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('countdown');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const elapsed = Math.floor((Date.now() - parsed.timestamp) / 1000);
        const secondsLeft = Math.max(0, parsed.seconds - elapsed);
        setTimeRemaining(secondsLeft);

        // If countdown already finished, trigger launch immediately
        if (secondsLeft <= 0) {
          setShouldLaunch(true);
        }
      } catch (err) {
        console.error('Failed to parse countdown from localStorage', err);
        localStorage.removeItem('countdown');
      }
    }
  }, []);

  const triggerLaunch = useCallback(() => {
    setShouldLaunch(true);
  }, []);

  const resetLaunch = useCallback(() => {
    setShouldLaunch(false);
    setTimeRemaining(600); // reset to 10 minutes
    localStorage.removeItem('countdown'); // clear persisted countdown
  }, []);

  const updateTimeRemaining = useCallback((seconds: number) => {
    setTimeRemaining(seconds);
    // Persist in localStorage with timestamp
    localStorage.setItem(
      'countdown',
      JSON.stringify({ seconds, timestamp: Date.now() })
    );
  }, []);

  return (
    <LaunchContext.Provider value={{ shouldLaunch, timeRemaining, triggerLaunch, resetLaunch, updateTimeRemaining }}>
      {children}
    </LaunchContext.Provider>
  );
}

export function useLaunch() {
  const context = useContext(LaunchContext);
  if (!context) throw new Error('useLaunch must be used within a LaunchProvider');
  return context;
}
