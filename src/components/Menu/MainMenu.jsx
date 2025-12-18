import React from 'react';
import './MainMenu.css';

export const MainMenu = ({ onStartGame }) => {
  return (
    <div className="main-menu">
      <div className="menu-container">
        <h1 className="game-title">
          <span className="title-text">Roguelike</span>
          <span className="title-subtitle">卡牌地下城</span>
        </h1>

        <div className="menu-content">
          <button className="menu-button start-button" onClick={onStartGame}>
            <span className="button-icon">⚔️</span>
            <span className="button-text">開始遊戲</span>
          </button>

          <button className="menu-button deck-button" disabled>
            <span className="button-icon">🃏</span>
            <span className="button-text">牌組編輯</span>
            <span className="coming-soon">敬請期待</span>
          </button>

          <button className="menu-button settings-button" disabled>
            <span className="button-icon">⚙️</span>
            <span className="button-text">設定</span>
            <span className="coming-soon">敬請期待</span>
          </button>
        </div>

        <div className="menu-footer">
          <p>版本 0.1.0</p>
        </div>
      </div>

      <div className="background-decoration">
        <div className="card-float card-1">🃏</div>
        <div className="card-float card-2">🎴</div>
        <div className="card-float card-3">🃏</div>
        <div className="card-float card-4">🎴</div>
      </div>
    </div>
  );
};