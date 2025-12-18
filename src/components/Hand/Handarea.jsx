import React, { useState } from 'react';
import { Card } from '../Card/Card';
import './HandArea.css';

export const HandArea = ({ hand, onCardClick, playerMp, gameState }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  
  if (hand.length === 0) {
    return (
      <div className="hand-area">
        <div className="empty-hand">沒有手牌</div>
      </div>
    );
  }

  // 計算每張卡片露出的寬度
  const calculateCardOffset = () => {
    const cardCount = hand.length;
    const containerWidth = typeof window !== 'undefined' ? window.innerWidth * 0.9 : 1000; // 容器寬度（螢幕的90%）
    const cardWidth = 150; // 單張卡片寬度
    
    if (cardCount <= 1) {
      return cardWidth; // 只有一張卡，不需要交疊
    }
    
    // 計算所有卡片交疊後的總寬度
    // 總寬度 = 第一張卡的完整寬度 + (其他卡片數量 × 露出寬度)
    const maxAllowedWidth = Math.min(containerWidth - 100, 1200); // 預留邊距，最大1200px
    
    // 計算每張卡需要的偏移量
    const neededOffset = (maxAllowedWidth - cardWidth) / (cardCount - 1);
    
    // 限制最小和最大偏移
    const minOffset = 40;
    const maxOffset = cardWidth; // 最多就是完整卡片寬度（不交疊）
    
    return Math.max(minOffset, Math.min(maxOffset, neededOffset));
  };

  const cardOffset = calculateCardOffset();

  return (
    <div className="hand-area">
      <div 
        className="hand-cards-overlap"
        style={{
          '--card-offset': `${cardOffset}px`,
          '--card-count': hand.length
        }}
      >
        {hand.map((card, index) => (
          <div
            key={`${card.card_id}-${index}`}
            className={`card-wrapper ${hoveredIndex === index ? 'hovered' : ''} ${hoveredIndex !== null && hoveredIndex !== index ? 'dimmed' : ''}`}
            style={{
              '--card-index': index,
              zIndex: hoveredIndex === index ? 100 : index
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <Card
              card={card}
              onClick={onCardClick}
              disabled={playerMp < card.card_cost || gameState !== 'ongoing'}
            />
          </div>
        ))}
      </div>
    </div>
  );
};