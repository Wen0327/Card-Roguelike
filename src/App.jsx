import React from 'react';
import { BattleScene } from './components/Battle/BattleScene';
import waterAttackCards from './data/cards/water_attack.json';
import fireAttackCards from './data/cards/fire_attack.json';
import './App.css';

function App() {
  // 測試用牌組（混合水和火屬性）
  const testDeck = [
    ...waterAttackCards.slice(0, 5).map(card => ({ ...card })),
    ...waterAttackCards.slice(0, 5).map(card => ({ ...card })),
    ...fireAttackCards.slice(0, 5).map(card => ({ ...card })),
    ...fireAttackCards.slice(0, 5).map(card => ({ ...card })),
    ...waterAttackCards.slice(5, 8).map(card => ({ ...card })),
    ...fireAttackCards.slice(5, 8).map(card => ({ ...card }))
  ];

  // 測試用敵人
  const testEnemy = {
    name: '史萊姆',
    maxHp: 150,
    hp: 150,
    attack: 12,
    attribute: 'grass'
  };

  return (
    <div className="App">
      <BattleScene 
        playerDeck={testDeck}
        enemy={testEnemy}
      />
    </div>
  );
}

export default App;
