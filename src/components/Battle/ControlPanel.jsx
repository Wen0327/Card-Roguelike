import React from 'react';
import './ControlPanel.css';

export const ControlPanel = ({ mp, maxMp, onEndTurn, disabled }) => {
  return (
    <div className="control-panel">
      <button 
        className="end-turn-circle-btn"
        onClick={onEndTurn}
        disabled={disabled}
      >
        <span className="btn-text">結束</span>
        <span className="btn-text">回合</span>
      </button>
      
      <div className="mp-display">
        <div className="mp-label">剩餘 MP</div>
        <div className="mp-value">
          <span className="mp-current">{mp}</span>
          <span className="mp-divider">/</span>
          <span className="mp-max">{maxMp}</span>
        </div>
      </div>
    </div>
  );
};