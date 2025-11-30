'use client';

import { useState } from 'react';

export default function InteractiveDemo() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('Click the button to interact!');

  const handleClick = () => {
    setCount(count + 1);
    const messages = [
      'Great! You clicked it!',
      'Keep going!',
      'You\'re on a roll!',
      'Impressive clicking!',
      'Almost there...',
      'You\'re a clicking champion!',
    ];
    setMessage(messages[Math.min(count, messages.length - 1)] || 'Keep clicking!');
  };

  const handleReset = () => {
    setCount(0);
    setMessage('Click the button to interact!');
  };

  return (
    <div className="interactive-demo">
      <p className="demo-message">{message}</p>
      <div className="demo-counter">
        <span className="counter-label">Clicks:</span>
        <span className="counter-value">{count}</span>
      </div>
      <div className="demo-buttons">
        <button className="demo-button" onClick={handleClick}>
          Click Me
        </button>
        <button className="demo-button demo-button-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>
      {count > 0 && (
        <div className="demo-visual">
          <div 
            className="demo-bar" 
            style={{ width: `${Math.min(count * 10, 100)}%` }}
          />
        </div>
      )}
    </div>
  );
}

