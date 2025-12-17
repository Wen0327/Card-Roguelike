import React, { useEffect } from 'react';
import { useBattle } from '../../hooks/useBattle';
import { PlayerStatus } from '../Player/PlayerStatus';
import { Enemy } from '../Enemy/Enemy';
import { Card } from '../Card/Card';
import './BattleScene.css';

export const BattleScene = ({ playerDeck, enemy }) => {
  const {
    player,
    enemy: currentEnemy,
    hand,
    battleDeck,
    turnCount,
    battleLog,
    gameState,
    initializeBattle,
    playCard,
    endTurn
  } = useBattle(playerDeck, enemy);

  useEffect(() => {
    initializeBattle();
  }, [initializeBattle]);

  const handleCardClick = (card) => {
    if (gameState === 'ongoing') {
      playCard(card);
    }
  };

  const handleEndTurn = () => {
    if (gameState === 'ongoing') {
      endTurn();
    }
  };

  return (
    <div className="battle-scene">
      <div className="battle-header">
        <h2>戰鬥進行中 - 回合 {turnCount}</h2>
      </div>

      <div className="battle-main">
        {/* 左側 - 玩家狀態 */}
        <div className="battle-left">
          <PlayerStatus player={player} />
          
          <div className="deck-info">
            <div className="deck-count">
              牌組剩餘：{battleDeck.length} 張
            </div>
          </div>

          <button 
            className="end-turn-btn"
            onClick={handleEndTurn}
            disabled={gameState !== 'ongoing'}
          >
            結束回合
          </button>
        </div>

        {/* 中間 - 敵人 */}
        <div className="battle-center">
          <Enemy enemy={currentEnemy} />
          
          {gameState === 'victory' && (
            <div className="game-result victory">
              <h2>🎉 勝利！ 🎉</h2>
            </div>
          )}
          
          {gameState === 'defeat' && (
            <div className="game-result defeat">
              <h2>💀 失敗... 💀</h2>
            </div>
          )}
        </div>

        {/* 右側 - 戰鬥日誌 */}
        <div className="battle-right">
          <div className="battle-log">
            <h3>戰鬥記錄</h3>
            <div className="log-content">
              {battleLog.map((log, index) => (
                <div key={index} className="log-entry">
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 底部 - 手牌區 */}
      <div className="battle-bottom">
        <div className="hand-area">
          <h3>手牌</h3>
          <div className="hand-cards">
            {hand.length === 0 ? (
              <div className="empty-hand">沒有手牌</div>
            ) : (
              hand.map((card, index) => (
                <Card
                  key={`${card.card_id}-${index}`}
                  card={card}
                  onClick={handleCardClick}
                  disabled={player.mp < card.card_cost || gameState !== 'ongoing'}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
