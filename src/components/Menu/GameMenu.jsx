import React, { useState } from "react";
import { HamburgerIcon } from "../UI/HamburgerIcon.jsx";
import "./GameMenu.css";

export const GameMenu = ({ onBackToMenu, onOpenSettings }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleAbandonBattle = () => {
    if (window.confirm("確定要放棄戰鬥嗎？所有進度將會丟失！")) {
      setIsOpen(false);
      onBackToMenu();
    }
  };

  const handleOpenSettings = () => {
    setIsOpen(false);
    if (onOpenSettings) {
      onOpenSettings();
    } else {
      alert("設定功能開發中...");
    }
  };

  return (
    <div className="game-menu">
      {/* 漢堡選單按鈕 */}
      <button
        className={`menu-button ${isOpen ? "active" : ""}`}
        onClick={toggleMenu}
        aria-label="選單"
      >
        <HamburgerIcon isOpen={isOpen} />
      </button>

      {/* 選單內容 */}
      {isOpen && (
        <>
          {/* 遮罩層 */}
          <div className="menu-overlay" onClick={toggleMenu}></div>

          {/* 選單面板 */}
          <div className="menu-panel">
            <div className="menu-header">
              <h3>選單</h3>
              <button className="close-btn" onClick={toggleMenu}>
                ✕
              </button>
            </div>

            <div className="menu-items">
              <button
                className="menu-item settings-item"
                onClick={handleOpenSettings}
              >
                <span className="menu-icon">⚙️</span>
                <div className="menu-item-content">
                  <span className="menu-item-title">遊戲設定</span>
                  <span className="menu-item-desc">調整音效、難度等選項</span>
                </div>
              </button>

              <button
                className="menu-item abandon-item"
                onClick={handleAbandonBattle}
              >
                <span className="menu-icon">🚪</span>
                <div className="menu-item-content">
                  <span className="menu-item-title">放棄戰鬥</span>
                  <span className="menu-item-desc">
                    返回主選單（進度不保存）
                  </span>
                </div>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
