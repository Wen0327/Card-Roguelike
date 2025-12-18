import { useState, useCallback, useEffect } from 'react';
import { PLAYER_INITIAL_STATE, HAND_RULES } from '../constants/gameConstants';
import { initializeBattleDeck, drawCards } from '../utils/deckManager';
import { calculateDamage } from '../utils/damageCalculator';

/**
 * 戰鬥系統 Hook
 * @param {Array} playerDeck - 玩家牌組
 * @param {Object} enemy - 敵人資料
 */
export const useBattle = (playerDeck, enemy) => {
  // 玩家狀態
  const [player, setPlayer] = useState({
    ...PLAYER_INITIAL_STATE
  });

  // 敵人狀態
  const [currentEnemy, setCurrentEnemy] = useState(enemy);

  // 牌組狀態
  const [battleDeck, setBattleDeck] = useState([]);
  const [hand, setHand] = useState([]);
  const [discardPile, setDiscardPile] = useState([]);

  // 戰鬥狀態
  const [turnCount, setTurnCount] = useState(0);
  const [battleLog, setBattleLog] = useState([]);
  const [gameState, setGameState] = useState('idle'); // idle, ongoing, victory, defeat

  // 初始化戰鬥
  const initializeBattle = useCallback(() => {
    // 重置玩家狀態
    setPlayer({
      ...PLAYER_INITIAL_STATE
    });

    // 重置敵人狀態
    setCurrentEnemy(enemy);

    // 洗牌並初始化牌組
    const shuffledDeck = initializeBattleDeck(playerDeck);
    const { drawnCards, remainingDeck } = drawCards(shuffledDeck, HAND_RULES.INITIAL_DRAW);

    setBattleDeck(remainingDeck);
    setHand(drawnCards);
    setDiscardPile([]);
    setTurnCount(1);
    setBattleLog(['戰鬥開始！']);
    setGameState('ongoing');
  }, [playerDeck, enemy]);

  // 回合開始抽牌
  const startTurn = useCallback(() => {
    const MAX_HAND_SIZE = 8;
    const drawCount = HAND_RULES.DRAW_PER_TURN;
    
    // 計算可以抽幾張（不超過手牌上限）
    const availableSlots = MAX_HAND_SIZE - hand.length;
    const actualDrawCount = Math.min(drawCount, availableSlots);
    
    if (actualDrawCount <= 0) {
      addLog('手牌已滿，無法抽牌');
      setTurnCount(prev => prev + 1);
      addLog(`--- 第 ${turnCount + 1} 回合 ---`);
      return;
    }
    
    if (battleDeck.length === 0) {
      // 如果牌組空了，將棄牌堆洗回牌組
      const shuffledDiscard = initializeBattleDeck(discardPile);
      setBattleDeck(shuffledDiscard);
      setDiscardPile([]);
      
      const { drawnCards, remainingDeck } = drawCards(shuffledDiscard, actualDrawCount);
      setBattleDeck(remainingDeck);
      setHand(prev => [...prev, ...drawnCards]);
      
      addLog('棄牌堆重新洗入牌組');
    } else {
      const { drawnCards, remainingDeck } = drawCards(battleDeck, actualDrawCount);
      setBattleDeck(remainingDeck);
      setHand(prev => [...prev, ...drawnCards]);
    }
    
    // 如果因為手牌滿而無法抽足夠的牌
    if (actualDrawCount < drawCount) {
      const discardedCount = drawCount - actualDrawCount;
      addLog(`手牌已滿，${discardedCount} 張卡被丟棄`);
    }

    setTurnCount(prev => prev + 1);
    addLog(`--- 第 ${turnCount + 1} 回合 ---`);
  }, [battleDeck, discardPile, turnCount, hand.length]);

  // 使用卡片
  const playCard = useCallback((card) => {
    // 檢查 MP 是否足夠
    if (player.mp < card.card_cost) {
      addLog('MP 不足！');
      return false;
    }

    // 扣除 MP
    setPlayer(prev => ({
      ...prev,
      mp: prev.mp - card.card_cost
    }));

    // 從手牌移除
    setHand(prev => prev.filter(c => c !== card));

    // 加入棄牌堆
    setDiscardPile(prev => [...prev, card]);

    // 執行卡片效果
    if (card.card_type === 'attack') {
      const damage = calculateDamage(
        card.card_effect,
        card.card_attribute,
        currentEnemy.attribute
      );

      setCurrentEnemy(prev => ({
        ...prev,
        hp: Math.max(0, prev.hp - damage)
      }));

      addLog(`使用 ${card.card_name}，對敵人造成 ${damage} 點傷害`);
    }

    return true;
  }, [player.mp, currentEnemy]);

  // 結束回合
  const endTurn = useCallback(() => {
    // 敵人行動
    if (currentEnemy.hp > 0) {
      const enemyDamage = currentEnemy.attack || 10;
      setPlayer(prev => ({
        ...prev,
        hp: Math.max(0, prev.hp - enemyDamage)
      }));
      addLog(`敵人攻擊，造成 ${enemyDamage} 點傷害`);
    }

    setPlayer(prev => ({
      ...prev,
      mp: 10
    }));

    // 開始新回合
    startTurn();
  }, [currentEnemy, startTurn]);

  // 添加戰鬥日誌
  const addLog = useCallback((message) => {
    setBattleLog(prev => [...prev, message]);
  }, []);

  // 檢查戰鬥結束條件
  useEffect(() => {
    if (gameState === 'ongoing') {
      if (player.hp <= 0) {
        setGameState('defeat');
        addLog('你被擊敗了...');
      } else if (currentEnemy.hp <= 0) {
        setGameState('victory');
        addLog('勝利！');
      }
    }
  }, [player.hp, currentEnemy.hp, gameState, addLog]);

  return {
    player,
    enemy: currentEnemy,
    hand,
    battleDeck,
    discardPile,
    turnCount,
    battleLog,
    gameState,
    
    initializeBattle,
    playCard,
    endTurn,
    startTurn
  };
};