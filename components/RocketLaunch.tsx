'use client';

import { useEffect, useState } from 'react';

export default function OrbitingRocket() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    setMounted(true);
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
          const newTheme = document.documentElement.getAttribute('data-theme') as 'light' | 'dark' || 'dark';
          setTheme(newTheme);
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });

    const initialTheme = document.documentElement.getAttribute('data-theme') as 'light' | 'dark' || 'dark';
    setTheme(initialTheme);

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`orbit-container ${mounted ? 'active' : ''}`}>
      <svg
        className="orbit-svg"
        width="100%"
        height="100%"
        viewBox="0 0 800 200"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Grayscale Engine Gradient */}
          <linearGradient id="cruiseGradient" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="var(--flame-color-start)" />
            <stop offset="100%" stopColor="var(--flame-color-end)" />
          </linearGradient>
        </defs>

        {/* --- BACKGROUND STARS (Increased Density) --- */}
        <g className="starfield-back" fill="var(--star-color)">
          {/* Layer 1 - Further back, slower */}
          <circle cx="100" cy="50" r="1.5" opacity="0.4" />
          <circle cx="300" cy="150" r="1" opacity="0.3" />
          <circle cx="500" cy="30" r="2" opacity="0.2" />
          <circle cx="700" cy="180" r="1.5" opacity="0.3" />
          <circle cx="200" cy="120" r="1" opacity="0.5" />
          <circle cx="50" cy="10" r="1" opacity="0.2" />
          <circle cx="150" cy="180" r="0.5" opacity="0.6" />
          <circle cx="350" cy="70" r="1.5" opacity="0.4" />
          <circle cx="550" cy="150" r="1" opacity="0.3" />
          <circle cx="750" cy="90" r="2" opacity="0.2" />
          <circle cx="250" cy="10" r="0.8" opacity="0.5" />
          <circle cx="450" cy="185" r="1.2" opacity="0.3" />
          <circle cx="650" cy="70" r="1" opacity="0.4" />
          <circle cx="50" cy="130" r="1.8" opacity="0.6" />
          <circle cx="180" cy="20" r="1" opacity="0.3" />
          <circle cx="380" cy="110" r="1.3" opacity="0.5" />
          <circle cx="580" cy="190" r="0.7" opacity="0.4" />
          <circle cx="780" cy="60" r="1.6" opacity="0.3" />
          <circle cx="90" cy="75" r="1.1" opacity="0.4" />
          <circle cx="290" cy="165" r="0.9" opacity="0.2" />
          <circle cx="490" cy="45" r="1.7" opacity="0.5" />
          <circle cx="690" cy="135" r="1.4" opacity="0.3" />
        </g>
        <g className="starfield-front" fill="var(--star-color)">
          {/* Layer 2 - Closer, faster */}
          <circle cx="50" cy="180" r="2" opacity="0.8" />
          <circle cx="400" cy="20" r="3" opacity="0.6" />
          <circle cx="650" cy="100" r="2" opacity="0.7" />
          <circle cx="750" cy="150" r="2.5" opacity="0.9" />
          <circle cx="150" cy="60" r="2.5" opacity="0.7" />
          <circle cx="350" cy="160" r="1.8" opacity="0.8" />
          <circle cx="550" cy="40" r="3.2" opacity="0.9" />
          <circle cx="20" cy="90" r="2.8" opacity="0.7" />
          <circle cx="220" cy="140" r="2.2" opacity="0.8" />
          <circle cx="420" cy="60" r="3" opacity="0.6" />
          <circle cx="620" cy="170" r="2.7" opacity="0.9" />
          <circle cx="720" cy="25" r="2.4" opacity="0.7" />
          <circle cx="120" cy="110" r="2.1" opacity="0.8" />
          <circle cx="320" cy="190" r="1.9" opacity="0.0" />
          <circle cx="520" cy="80" r="2.6" opacity="0.7" />
          <circle cx="720" cy="160" r="2.3" opacity="0.8" />
          <circle cx="10" cy="30" r="2.9" opacity="0.6" />
        </g>

        {/* --- MOVING ROCKET GROUP --- */}
        <g className="rocket-assembly">
          <g className="engine-burn">
            <path d="M40 100 Q-10 85 -50 100 Q-10 115 40 100" fill="url(#cruiseGradient)" opacity="0.8" className="flame-pulse" />
            <path d="M45 100 Q20 92 0 100 Q20 108 45 100" fill="var(--flame-core-color)" opacity="0.9" />
          </g>
          <g className="rocket-body">
            <path d="M40 85 L100 85 Q110 85 120 100 Q110 115 100 115 L40 115 L40 85 Z" fill="var(--rocket-body-color)" stroke="var(--rocket-stroke-color)" strokeWidth="1" />
            <path d="M40 85 L35 90 L35 110 L40 115 Z" fill="var(--rocket-nozzle-color)" />
            <path d="M100 85 L100 115 Q130 115 140 100 Q130 85 100 85" fill="var(--rocket-accent-color)" stroke="var(--rocket-stroke-color)" strokeWidth="1" />
            <ellipse cx="105" cy="100" rx="10" ry="6" fill="var(--window-fill)" stroke="var(--window-stroke)" strokeWidth="1.5" />
            <ellipse cx="102" cy="98" rx="3" ry="1.5" fill="var(--window-reflection-color)" opacity="0.9" />
            <path d="M50 85 L40 60 L70 85" fill="var(--rocket-accent-color)" stroke="var(--rocket-stroke-color)" />
            <path d="M50 115 L40 140 L70 115" fill="var(--rocket-accent-color)" stroke="var(--rocket-stroke-color)" />
            <line x1="70" y1="85" x2="70" y2="115" stroke="var(--rocket-stroke-color)" strokeWidth="0.5" />
            <line x1="85" y1="85" x2="85" y2="115" stroke="var(--rocket-stroke-color)" strokeWidth="0.5" />
            <rect x="75" y="95" width="10" height="10" fill="var(--detail-color)" opacity="0.3" rx="2" />
          </g>
        </g>
      </svg>

      <style jsx global>{`
        /* 🚀 Grayscale Theming */

        /* --- CSS VARIABLES (Default to Dark Mode / Space) --- */
        .orbit-container {
          --rocket-body-color: #F0F0F0;
          --rocket-accent-color: #CCCCCC;
          --rocket-stroke-color: #333;
          --rocket-nozzle-color: #333;
          --detail-color: #E0E0E0;
          
          --flame-color-start: #FFFFFF;
          --flame-color-end: #EEEEEE;
          --flame-core-color: #FFFFFF;
          
          --window-fill: #555;
          --window-stroke: #CCC;
          --window-reflection-color: #FFF;
          
          --star-color: #FFF; /* White stars for dark theme */
          
          width: 100%;
          height: 200px;
          overflow: hidden;
          position: relative;
        }

        /* --- LIGHT MODE OVERRIDES (Day Sky / Atmosphere) --- */
        [data-theme='light'] .orbit-container {
          --rocket-body-color: #333333;
          --rocket-accent-color: #666666;
          --rocket-stroke-color: #F0F0F0;
          --rocket-nozzle-color: #666;
          --detail-color: #444444;

          --flame-color-start: #111111;
          --flame-color-end: #333333;
          --flame-core-color: #000000;
          
          --window-fill: #999;
          --window-stroke: #333;
          --window-reflection-color: #000;
          
          --star-color: #000; /* Black stars for light theme */
        }
        
        /* --- ANIMATION STYLES --- */

        /* Removed specialOrbit animation */

        .active .rocket-assembly {
          animation: orbitPass 20s linear infinite;
        }

        @keyframes orbitPass {
          0% { transform: translateX(-200px) translateY(0px); }
          25% { transform: translateX(25vw) translateY(-10px); }
          50% { transform: translateX(50vw) translateY(0px); }
          75% { transform: translateX(75vw) translateY(10px); }
          100% { transform: translateX(110vw) translateY(0px); }
        }

        .flame-pulse {
          transform-origin: 40px 100px;
          animation: enginePulse 0.2s alternate infinite;
        }

        @keyframes enginePulse {
          from { transform: scaleX(1); opacity: 0.8; }
          to { transform: scaleX(1.1); opacity: 0.6; }
        }

        /* Starfield animations adjusted to cover more distance */
        .starfield-back {
            animation: starScrollBack 40s linear infinite; /* Slower, further back */
        }
        .starfield-front {
            animation: starScrollFront 20s linear infinite; /* Faster, closer */
        }

        @keyframes starScrollBack {
          from { transform: translateX(0); }
          to { transform: translateX(-2000px); } /* Longer distance */
        }
        
        @keyframes starScrollFront {
          from { transform: translateX(0); }
          to { transform: translateX(-2000px); } /* Longer distance */
        }
        
        .active .rocket-body {
            transform-origin: center;
            animation: zeroGRoll 10s ease-in-out infinite alternate;
        }
        
        @keyframes zeroGRoll {
            from { transform: rotate(1deg); }
            to { transform: rotate(-1deg); }
        }
      `}</style>
    </div>
  );
}