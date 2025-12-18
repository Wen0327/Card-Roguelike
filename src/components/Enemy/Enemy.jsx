import React from 'react';
import './Enemy.css';

export const Enemy = ({ enemy, onClick, isSelected }) => {
  const handleClick = (e) => {
    e.stopPropagation();
    onClick(enemy);
  };

  return (
    <div 
      className={`enemy-sprite ${isSelected ? 'selected' : ''}`}
      onClick={handleClick}
    >
      <div className="enemy-image">
        <div className="enemy-icon">👹</div>
      </div>
      
      {/* 簡單的血量指示器 */}
      <div className="enemy-hp-indicator">
        <div 
          className="enemy-hp-indicator-fill"
          style={{ width: `${(enemy.hp / enemy.maxHp) * 100}%` }}
        />
      </div>
    </div>
  );
};