import React, { useState, useEffect, useRef } from 'react';
import { Card } from '../Card/Card';
import { CardShatter } from '../Card/CardShatter';
import './HandArea.css';

export const HandArea = ({ hand, onCardClick, playerMp, gameState, cardsToDiscard = null, onDiscardComplete }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [animatingCards, setAnimatingCards] = useState(new Set());
  const [prevHandLength, setPrevHandLength] = useState(0);
  const [shatterEffects, setShatterEffects] = useState([]);
  const containerRef = useRef(null);
  
  // 手機版觸控狀態
  const [touchState, setTouchState] = useState({
    startY: 0,
    currentY: 0,
    isDragging: false,
    cardIndex: null
  });
  
  // 計算每張卡片露出的寬度 - 放在前面避免引用錯誤
  const calculateCardOffset = () => {
    const cardCount = hand.length;
    const containerWidth = typeof window !== 'undefined' ? window.innerWidth * 0.9 : 1000;
    const cardWidth = 150;
    
    if (cardCount <= 1) {
      return cardWidth;
    }
    
    const maxAllowedWidth = Math.min(containerWidth - 100, 1200);
    const neededOffset = (maxAllowedWidth - cardWidth) / (cardCount - 1);
    
    const minOffset = 40; // 最少露出 40px
    const maxOffset = cardWidth;
    
    return Math.max(minOffset, Math.min(maxOffset, neededOffset));
  };
  
  // 監聽新卡加入
  useEffect(() => {
    if (hand.length > prevHandLength) {
      // 計算新加入的卡片數量
      const newCardsCount = hand.length - prevHandLength;
      const startIndex = hand.length - newCardsCount;
      
      // 為每張新卡添加動畫
      for (let i = 0; i < newCardsCount; i++) {
        const cardIndex = startIndex + i;
        const delay = i * 150; // 每張卡間隔 150ms
        
        setTimeout(() => {
          setAnimatingCards(prev => new Set([...prev, cardIndex]));
          
          // 動畫結束後移除標記
          setTimeout(() => {
            setAnimatingCards(prev => {
              const next = new Set(prev);
              next.delete(cardIndex);
              return next;
            });
          }, 400); // 滑入動畫時長
        }, delay);
      }
    }
    
    setPrevHandLength(hand.length);
  }, [hand.length, prevHandLength]);
  
  // 監聽需要丟棄的卡片（破碎動畫）
  useEffect(() => {
    console.log('cardsToDiscard:', cardsToDiscard); // Debug
    
    if (cardsToDiscard && containerRef.current) {
      // 立即保存值，避免在 setTimeout 回調中 cardsToDiscard 變成 null
      const startIndex = cardsToDiscard.startIndex;
      const endIndex = cardsToDiscard.endIndex;
      const discardCount = endIndex - startIndex;
      
      console.log('觸發破碎動畫，卡片數量:', discardCount, { startIndex, endIndex }); // Debug
      
      // 計算等待時間：
      // - 新卡數量 * 150ms（依序滑入間隔）+ 400ms（最後一張滑入時間）+ 600ms（停留時間）
      const slideInTime = discardCount * 150 + 400;
      const pauseTime = 600;
      const totalWaitTime = slideInTime + pauseTime;
      
      console.log('等待時間:', { slideInTime, pauseTime, totalWaitTime }); // Debug
      
      setTimeout(() => {
        const container = containerRef.current;
        if (!container) return;
        
        const rect = container.getBoundingClientRect();
        console.log('容器位置:', rect); // Debug
        
        // 為每張丟棄的卡創建破碎效果（使用保存的值）
        for (let i = startIndex; i < endIndex; i++) {
          const cardIndex = i;
          const discardIndex = i - startIndex;
          
          setTimeout(() => {
            // 計算卡片位置
            const cardOffset = calculateCardOffset();
            const cardX = rect.left + (cardIndex * cardOffset);
            const cardY = rect.top + rect.height / 2 - 110;
            
            console.log(`創建破碎效果 ${discardIndex} (手牌索引 ${cardIndex}):`, { cardX, cardY }); // Debug
            
            setShatterEffects(prev => [...prev, {
              id: `shatter-${Date.now()}-${discardIndex}`,
              x: cardX,
              y: cardY,
              width: 150,
              height: 220
            }]);
          }, discardIndex * 300); // 每張卡間隔 300ms
        }
        
        // 所有破碎動畫結束後清除
        setTimeout(() => {
          setShatterEffects([]);
          if (onDiscardComplete) {
            onDiscardComplete();
          }
        }, 150);
      }, 600);
    }
  }, [cardsToDiscard, onDiscardComplete, hand]);
  
  // 觸控事件處理
  const handleTouchStart = (e, index, card) => {
    const touch = e.touches[0];
    setTouchState({
      startY: touch.clientY,
      currentY: touch.clientY,
      isDragging: true,
      cardIndex: index,
      card: card
    });
    setHoveredIndex(index); // 顯示完整卡片
  };
  
  const handleTouchMove = (e, index) => {
    if (touchState.isDragging && touchState.cardIndex === index) {
      const touch = e.touches[0];
      setTouchState(prev => ({
        ...prev,
        currentY: touch.clientY
      }));
    }
  };
  
  const handleTouchEnd = (e, index, card) => {
    if (touchState.isDragging && touchState.cardIndex === index) {
      const dragDistance = touchState.startY - touchState.currentY;
      
      // 向上滑超過 50px 且 MP 足夠 → 使用卡片
      if (dragDistance > 50 && playerMp >= card.card_cost && gameState === 'ongoing') {
        onCardClick(card);
      }
      
      // 重置狀態
      setTouchState({
        startY: 0,
        currentY: 0,
        isDragging: false,
        cardIndex: null,
        card: null
      });
      setHoveredIndex(null);
    }
  };
  
  if (hand.length === 0) {
    return (
      <div className="hand-area">
        <div className="empty-hand">沒有手牌</div>
      </div>
    );
  }

  const cardOffset = calculateCardOffset();

  return (
    <div className="hand-area" ref={containerRef}>
      <div 
        className="hand-cards-overlap"
        style={{
          '--card-offset': `${cardOffset}px`,
          '--card-count': hand.length
        }}
      >
        {hand.map((card, index) => {
          const isDragging = touchState.isDragging && touchState.cardIndex === index;
          const dragOffset = isDragging ? touchState.startY - touchState.currentY : 0;
          
          return (
            <div
              key={`${card.card_id}-${index}`}
              className={`card-wrapper 
                ${hoveredIndex === index ? 'hovered' : ''} 
                ${hoveredIndex !== null && hoveredIndex !== index ? 'dimmed' : ''}
                ${animatingCards.has(index) ? 'card-entering' : ''}
                ${isDragging ? 'dragging' : ''}
              `}
              style={{
                '--card-index': index,
                '--enter-delay': `${index * 0.15}s`,
                transform: isDragging ? `translateY(-${dragOffset}px)` : undefined,
                zIndex: hoveredIndex === index ? 100 : index
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onTouchStart={(e) => handleTouchStart(e, index, card)}
              onTouchMove={(e) => handleTouchMove(e, index)}
              onTouchEnd={(e) => handleTouchEnd(e, index, card)}
            >
              <Card
                card={card}
                onClick={onCardClick}
                disabled={playerMp < card.card_cost || gameState !== 'ongoing'}
              />
            </div>
          );
        })}
      </div>
      
      {/* 破碎效果 */}
      {shatterEffects.map(effect => (
        <CardShatter
          key={effect.id}
          x={effect.x}
          y={effect.y}
          width={effect.width}
          height={effect.height}
          onComplete={() => {
            setShatterEffects(prev => prev.filter(e => e.id !== effect.id));
          }}
        />
      ))}
    </div>
  );
};