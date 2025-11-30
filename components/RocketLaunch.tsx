'use client';

import { useEffect, useState } from 'react';
import { useLaunch } from './LaunchContext';

export default function RocketLaunch() {
  const { shouldLaunch, timeRemaining, resetLaunch } = useLaunch();
  const [isAnimating, setIsAnimating] = useState(false);
  
  // Calculate progress (0 to 1) - 0 means ready to launch, 1 means just started
  const initialTime = 120; // 2 minutes
  const progress = Math.max(0, Math.min(1, timeRemaining / initialTime));
  const launchProgress = 1 - progress; // Inverted: 0 = start, 1 = launch

  useEffect(() => {
    if (shouldLaunch && !isAnimating) {
      setIsAnimating(true);
      // Reset after animation completes (6 seconds)
      const timer = setTimeout(() => {
        setIsAnimating(false);
        resetLaunch();
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [shouldLaunch, isAnimating, resetLaunch]);

  // Calculate smoke opacity and amount based on countdown
  const smokeOpacity = Math.min(0.8, launchProgress * 1.5);
  const smokeAmount = Math.floor(launchProgress * 8); // 0-8 smoke particles
  
  // Launch pad retraction (0 = fully extended, 1 = fully retracted)
  const padRetraction = Math.min(1, launchProgress * 1.2);
  
  // Rocket subtle movement/shake as it prepares
  const rocketShake = launchProgress > 0.7 ? (launchProgress - 0.7) * 3 : 0;

  return (
    <div className={`rocket-side-container ${isAnimating ? 'launch-triggered' : ''}`}>
      <svg
        className="rocket-side-svg"
        viewBox="0 0 150 400"
        preserveAspectRatio="xMidYMin meet"
      >
        {/* Launch Pad / Holder Mechanism */}
        <g className="launch-pad" style={{ transform: `translateY(${padRetraction * 20}px)` }}>
          {/* Left support arm */}
          <path
            d="M40 380 L50 360 L50 380 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.6 - padRetraction * 0.6}
          />
          {/* Right support arm */}
          <path
            d="M110 380 L100 360 L100 380 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.6 - padRetraction * 0.6}
          />
          {/* Base platform */}
          <line
            x1="45"
            y1="380"
            x2="105"
            y2="380"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="3,2"
            opacity={0.5 - padRetraction * 0.5}
          />
        </g>

        {/* Smoke particles - gradually appearing */}
        <g className="smoke-group" opacity={smokeOpacity}>
          {Array.from({ length: smokeAmount }).map((_, i) => {
            const offsetX = (i % 3 - 1) * 8;
            const offsetY = i * 12;
            const size = 4 + (i % 3) * 2;
            return (
              <circle
                key={i}
                cx={75 + offsetX}
                cy={380 - offsetY}
                r={size}
                fill="currentColor"
                opacity={0.3 - (i * 0.03)}
                style={{
                  animation: `smokeRise ${2 + i * 0.3}s ease-out infinite`,
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            );
          })}
        </g>

        {/* Exhaust flame - grows as countdown progresses */}
        <g className="exhaust-group" opacity={Math.min(1, launchProgress * 2)}>
          <path
            d="M70 380 Q75 400 80 380 Q77 390 75 385 Q73 390 70 380"
            className="exhaust-flame"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            style={{
              transform: `scaleY(${0.5 + launchProgress * 0.5})`,
            }}
          />
          <path
            d="M68 375 Q75 395 82 375 Q77 385 75 380 Q73 385 68 375"
            className="exhaust-flame exhaust-flame-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            style={{
              transform: `scaleY(${0.5 + launchProgress * 0.5})`,
            }}
          />
        </g>

        {/* Rocket body - subtle shake as it prepares */}
        <g 
          className="rocket-body"
          style={{
            transform: `translateX(${Math.sin(rocketShake * 10) * 2}px)`,
            transition: 'transform 0.1s ease-out',
          }}
        >
          {/* Nose cone */}
          <path
            d="M75 280 L65 310 L68 315 L75 310 L82 315 L85 310 L75 280 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Main body */}
          <path
            d="M65 310 L65 360 L68 365 L82 365 L85 360 L85 310"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Fins */}
          <path
            d="M65 330 L55 345 L65 345"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M85 330 L95 345 L85 345"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Window - glows as launch approaches */}
          <circle
            cx="75"
            cy="330"
            r="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity={0.6 + launchProgress * 0.4}
          />
          
          {/* Body details */}
          <path
            d="M68 315 L82 315"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.6"
          />
          <path
            d="M68 335 L82 335"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.6"
          />
        </g>

        {/* Status indicator lines - show readiness */}
        <g className="status-indicators" opacity={launchProgress * 0.6}>
          <line
            x1="30"
            y1="320"
            x2="30"
            y2="340"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2,2"
          />
          <line
            x1="120"
            y1="320"
            x2="120"
            y2="340"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2,2"
          />
        </g>
      </svg>
    </div>
  );
}
