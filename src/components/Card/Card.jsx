import React from 'react';
import './Card.css';

const ATTRIBUTE_COLORS = {
  water: '#4A90E2',
  fire: '#E74C3C',
  grass: '#27AE60',
  neutral: '#95A5A6',
  chaos: '#8E44AD',
  holy: '#F39C12'
};

const ATTRIBUTE_NAMES = {
  water: '水',
  fire: '火',
  grass: '草',
  neutral: '無',
  chaos: '混沌',
  holy: '聖潔'
};

export const Card = ({ card, onClick, disabled = false }) => {
  const handleClick = () => {
    if (!disabled && onClick) {
      onClick(card);
    }
  };

  const attributeColor = ATTRIBUTE_COLORS[card.card_attribute] || '#95A5A6';

  return (
    <div 
      className={`card ${disabled ? 'card-disabled' : ''}`}
      onClick={handleClick}
      style={{ borderColor: attributeColor }}
    >
      <div className="card-header" style={{ backgroundColor: attributeColor }}>
        <span className="card-name">{card.card_name}</span>
        <span className="card-cost">MP: {card.card_cost}</span>
      </div>
      
      <div className="card-body">
        <div className="card-attribute">
          {ATTRIBUTE_NAMES[card.card_attribute]}
        </div>
        
        <div className="card-effect">
          <span className="effect-label">傷害：</span>
          <span className="effect-value">{card.card_effect}</span>
        </div>
        
        <div className="card-description">
          {card.card_description}
        </div>
      </div>
    </div>
  );
};
