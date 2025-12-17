import React from 'react';
import './PlayerStatus.css';

export const PlayerStatus = ({ player }) => {
  const hpPercentage = (player.hp / player.maxHp) * 100;
  const mpPercentage = (player.mp / player.maxMp) * 100;

  return (
    <div className="player-status">
      <h3 className="player-title">玩家</h3>
      
      <div className="status-bar">
        <div className="status-label">
          <span>HP</span>
          <span>{player.hp} / {player.maxHp}</span>
        </div>
        <div className="status-bar-bg">
          <div 
            className="status-bar-fill hp-bar"
            style={{ width: `${hpPercentage}%` }}
          />
        </div>
      </div>

      <div className="status-bar">
        <div className="status-label">
          <span>MP</span>
          <span>{player.mp} / {player.maxMp}</span>
        </div>
        <div className="status-bar-bg">
          <div 
            className="status-bar-fill mp-bar"
            style={{ width: `${mpPercentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};
