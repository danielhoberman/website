'use client';

import { useEffect, useState, useRef } from 'react';
import { useLaunch } from './LaunchContext';

export default function Countdown() {
  const { triggerLaunch, updateTimeRemaining } = useLaunch();
  const [totalSeconds, setTotalSeconds] = useState<number | null>(null);
  const hasLaunchedRef = useRef(false);

  const calculateTime = (seconds: number) => {
    const days = Math.floor(seconds / (24 * 60 * 60));
    const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((seconds % (60 * 60)) / 60);
    const secs = seconds % 60;
    return { days, hours, minutes, seconds: secs };
  };

  // Initialize countdown
  useEffect(() => {
    // Set initial countdown time to 2 minutes (120 seconds)
    const initialSeconds = 2 * 60; // 2 minutes in seconds
    
    let seconds = initialSeconds;
    
    // Try to get stored countdown from localStorage
    const stored = localStorage.getItem('countdown');
    if (stored) {
      const parsed = JSON.parse(stored);
      const elapsed = Math.floor((Date.now() - parsed.timestamp) / 1000);
      seconds = Math.max(0, parsed.seconds - elapsed);
    } else {
      // Store initial countdown
      localStorage.setItem('countdown', JSON.stringify({
        seconds: initialSeconds,
        timestamp: Date.now()
      }));
    }

    setTotalSeconds(seconds);

    // If countdown is already at 0, trigger launch immediately
    if (seconds <= 0 && !hasLaunchedRef.current) {
      hasLaunchedRef.current = true;
      triggerLaunch();
      localStorage.removeItem('countdown');
    }
  }, [triggerLaunch]);

  // Update context when totalSeconds changes
  useEffect(() => {
    if (totalSeconds !== null) {
      updateTimeRemaining(totalSeconds);
    }
  }, [totalSeconds, updateTimeRemaining]);

  // Countdown interval
  useEffect(() => {
    if (totalSeconds === null) return;

    const interval = setInterval(() => {
      setTotalSeconds((prev) => {
        if (prev === null || prev <= 0) {
          if (prev === 0 && !hasLaunchedRef.current) {
            hasLaunchedRef.current = true;
            triggerLaunch();
            localStorage.removeItem('countdown');
          }
          clearInterval(interval);
          return 0;
        }

        const newSeconds = prev - 1;

        // Update localStorage
        localStorage.setItem('countdown', JSON.stringify({
          seconds: newSeconds,
          timestamp: Date.now()
        }));

        return newSeconds;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [totalSeconds, triggerLaunch]);

  if (totalSeconds === null) {
    return (
      <div className="countdown">
        <span className="countdown-label">T-Minus</span>
        <span className="countdown-time">--</span>
        <span className="countdown-separator">:</span>
        <span className="countdown-time">--</span>
        <span className="countdown-label">to Next Launch</span>
      </div>
    );
  }

  const { days, hours, minutes, seconds } = calculateTime(totalSeconds);

  return (
    <div className="countdown">
      <span className="countdown-label">T-Minus</span>
      <span className="countdown-time">{String(minutes).padStart(2, '0')}</span>
      <span className="countdown-separator">:</span>
      <span className="countdown-time">{String(seconds).padStart(2, '0')}</span>
      {days === 0 && hours === 0 && minutes === 0 && seconds === 0 ? (
        <span className="countdown-label">Launch!</span>
      ) : (
        <span className="countdown-label">to Next Launch</span>
      )}
    </div>
  );
}

