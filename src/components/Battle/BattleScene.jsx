import React, { useEffect } from "react";
import { useBattle } from "../../hooks/useBattle";
import { CircularHP } from "../Player/CircularHP";
import { Enemy } from "../Enemy/Enemy";
import { Card } from "../Card/Card";
import { GameMenu } from "../Menu/GameMenu";
import { ControlPanel } from "./ControlPanel";
import "./BattleScene.css";

export const BattleScene = ({ playerDeck, enemy, onBackToMenu }) => {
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
    endTurn,
  } = useBattle(playerDeck, enemy);

  useEffect(() => {
    initializeBattle();
  }, [initializeBattle]);

  const handleCardClick = (card) => {
    if (gameState === "ongoing") {
      playCard(card);
    }
  };

  const handleEndTurn = () => {
    if (gameState === "ongoing") {
      endTurn();
    }
  };

  return (
    <div className="battle-scene">
      {/* 頂部區域 */}
      <div className="battle-top">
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
        {/* 左側：戰鬥日誌（桌面版） */}
        <div className="battle-log-side">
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

        {/* 中間：敵人 */}
        <div className="battle-center">
          <Enemy enemy={currentEnemy} />

          {gameState === "victory" && (
            <div className="game-result victory">
              <h2>🎉 勝利！ 🎉</h2>
            </div>
          )}

          {gameState === "defeat" && (
            <div className="game-result defeat">
              <h2>💀 失敗... 💀</h2>
            </div>
          )}
        </div>

        {/* 右側：控制面板 */}
        <div className="battle-controls">
          <ControlPanel
            mp={player.mp}
            maxMp={player.maxMp}
            onEndTurn={handleEndTurn}
            disabled={gameState !== "ongoing"}
          />
        </div>
      </div>

      {/* 底部：手牌區 */}
      <div className="battle-bottom">
        <div className="hand-area">
          <div className="hand-cards">
            {hand.length === 0 ? (
              <div className="empty-hand">沒有手牌</div>
            ) : (
              hand.map((card, index) => (
                <Card
                  key={`${card.card_id}-${index}`}
                  card={card}
                  onClick={handleCardClick}
                  disabled={
                    player.mp < card.card_cost || gameState !== "ongoing"
                  }
                />
              ))
            )}
          </div>
        </div>

        {/* 右下：牌組剩餘 */}
        <div className="deck-remaining">牌組剩餘：{battleDeck.length}</div>
      </div>
    </div>
  );
};
