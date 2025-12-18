import React, { useState } from "react";
import { BattleScene } from "./components/Battle/BattleScene";
import waterAttackCards from "./data/cards/water_attack.json";
import fireAttackCards from "./data/cards/fire_attack.json";
import "./App.css";
import { MainMenu } from "./components/Menu/MainMenu";

function App() {
  const [gameState, setGameState] = useState("menu"); // menu, battle
  // 測試用牌組（混合水和火屬性）
  const testDeck = [
    ...waterAttackCards.slice(0, 5).map((card) => ({ ...card })),
    ...waterAttackCards.slice(0, 5).map((card) => ({ ...card })),
    ...fireAttackCards.slice(0, 5).map((card) => ({ ...card })),
    ...fireAttackCards.slice(0, 5).map((card) => ({ ...card })),
    ...waterAttackCards.slice(5, 8).map((card) => ({ ...card })),
    ...fireAttackCards.slice(5, 8).map((card) => ({ ...card })),
  ];

  // 測試用敵人
  const testEnemy = {
    id: "slime_001",
    name: "史萊姆",
    maxHp: 150,
    hp: 150,
    attack: 12,
    attribute: "grass",
  };

  const handleStartGame = () => {
    setGameState("battle");
  };

  const handleBackToMenu = () => {
    setGameState("menu");
  };

  return (
    <div className="App">
      {gameState === "menu" ? (
        <MainMenu onStartGame={handleStartGame} />
      ) : (
        <BattleScene
          playerDeck={testDeck}
          enemy={testEnemy}
          onBackToMenu={handleBackToMenu}
        />
      )}
    </div>
  );
}

export default App;
