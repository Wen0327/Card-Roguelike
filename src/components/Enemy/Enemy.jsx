import React from 'react';
import './Enemy.css';

const ATTRIBUTE_NAMES = {
  water: '水',
  fire: '火',
  grass: '草',
  neutral: '無',
  chaos: '混沌',
  holy: '聖潔'
};

export const Enemy = ({ enemy }) => {
  const hpPercentage = (enemy.hp / enemy.maxHp) * 100;

  return (
    <div className="enemy-container">
      <div className="enemy-card">
        <h3 className="enemy-name">{enemy.name}</h3>
        
        <div className="enemy-image">
          <div className="enemy-sprite">👹</div>
        </div>

        <div className="enemy-attribute">
          屬性：{ATTRIBUTE_NAMES[enemy.attribute]}
        </div>

        <div className="enemy-hp">
          <div className="hp-label">
            <span>HP</span>
            <span>{enemy.hp} / {enemy.maxHp}</span>
          </div>
          <div className="hp-bar-bg">
            <div 
              className="hp-bar-fill"
              style={{ width: `${hpPercentage}%` }}
            />
          </div>
        </div>

        <div className="enemy-attack">
          攻擊力：{enemy.attack}
        </div>
      </div>
    </div>
  );
};
