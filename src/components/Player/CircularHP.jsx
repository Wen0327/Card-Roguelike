import React from 'react';
import './CircularHP.css';

export const CircularHP = ({ hp, maxHp }) => {
  const percentage = (hp / maxHp) * 100;

  return (
    <div className="circular-hp">
      <div className="hp-circle-container">
        <svg className="hp-circle" viewBox="0 0 100 100">
          <circle className="hp-circle-bg" cx="50" cy="50" r="45" />
          <circle
            className="hp-circle-progress"
            cx="50" cy="50" r="45"
            style={{
              strokeDasharray: `${percentage * 2.827} 282.7`,
              opacity: percentage > 0 ? 1 : 0
            }}
          />
        </svg>
        
        <div className="hp-value">
          <span className="hp-current">{hp}</span>
          <span className="hp-divider">/</span>
          <span className="hp-max">{maxHp}</span>
        </div>
      </div>
      
      <div className="hp-label">HP</div>
    </div>
  );
};