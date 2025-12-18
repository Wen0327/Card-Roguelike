import React, { useEffect, useState } from 'react';
import { useBattle } from '../../hooks/useBattle';
import { CircularHP } from '../Player/CircularHP';
import { Enemy } from '../Enemy/Enemy';
import { EnemyDetail } from '../Enemy/EnemyDetail';
import { Card } from '../Card/Card';
import { GameMenu } from '../Menu/GameMenu';
import { ControlPanel } from './ControlPanel';
import { HandArea } from '../Hand/HandArea';
import './BattleScene.css';

export const BattleScene = ({ playerDeck, enemy, onBackToMenu }) => {
  const {
    player,
    enemy: currentEnemy,
    hand,
    battleDeck,
    turnCount,
    battleLog,
    gameState,
    cardsToDiscard,
    initializeBattle,
    playCard,
    endTurn,
    clearDiscardedCards,
  } = useBattle(playerDeck, enemy);

  // 選中的敵人（用於顯示詳情）
  const [selectedEnemy, setSelectedEnemy] = useState(null);
  
  // Debug: 監控傳遞到 BattleScene 的 cardsToDiscard
  useEffect(() => {
    console.log('📦 BattleScene 接收到 cardsToDiscard:', cardsToDiscard);
  }, [cardsToDiscard]);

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

  const handleEnemyClick = (enemy) => {
    setSelectedEnemy(enemy);
  };

  const handleUnselectEnemy = () => {
    setSelectedEnemy(null);
  };

  return (
    <div className="battle-scene" onClick={handleUnselectEnemy}>
      {/* 頂部區域 */}
      <div className="battle-top" onClick={(e) => e.stopPropagation()}>
        {/* 左上：選單 */}
        <div className="top-left">
          <GameMenu onBackToMenu={onBackToMenu} />
        </div>

        {/* 中上：回合資訊 */}
        <div className="top-center">
          <div className="turn-info">回合 {turnCount}</div>
        </div>

        {/* 右上：玩家 HP */}
        <div className="top-right">
          <CircularHP hp={player.hp} maxHp={player.maxHp} />
        </div>
      </div>

      {/* 主要戰鬥區域 */}
      <div className="battle-main-area">
        {/* 左側：敵人詳情 */}
        <div className="battle-enemy-detail" onClick={(e) => e.stopPropagation()}>
          <EnemyDetail enemy={selectedEnemy} />
        </div>

        {/* 中間：敵人圖片 */}
        <div className="battle-center">
          <Enemy 
            enemy={currentEnemy} 
            onClick={handleEnemyClick}
            isSelected={selectedEnemy?.id === currentEnemy?.id}
          />
          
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

        {/* 右側：控制面板 */}
        <div className="battle-controls" onClick={(e) => e.stopPropagation()}>
          <ControlPanel
            mp={player.mp}
            maxMp={player.maxMp}
            onEndTurn={handleEndTurn}
            disabled={gameState !== 'ongoing'}
          />
        </div>
      </div>

      {/* 底部：手牌區 */}
      <div className="battle-bottom" onClick={(e) => e.stopPropagation()}>
        <HandArea
          hand={hand}
          onCardClick={handleCardClick}
          playerMp={player.mp}
          gameState={gameState}
          cardsToDiscard={cardsToDiscard}
          onDiscardComplete={clearDiscardedCards}
        />

        {/* 右下：牌組剩餘 */}
        <div className="deck-remaining">
          牌組剩餘：{battleDeck.length}
        </div>
      </div>
    </div>
  );
};