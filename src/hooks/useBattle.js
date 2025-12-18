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
  const [cardsToDiscard, setCardsToDiscard] = useState(null); // 改為 {startIndex, endIndex} 或 null
  
  // Debug: 監控 cardsToDiscard 變化
  useEffect(() => {
    console.log('🔥 useBattle - cardsToDiscard 變化:', cardsToDiscard);
  }, [cardsToDiscard]);

  // 戰鬥狀態
  const [turnCount, setTurnCount] = useState(0);
  const [battleLog, setBattleLog] = useState([]);
  const [gameState, setGameState] = useState('idle'); // idle, ongoing, victory, defeat

  // 初始化戰鬥
  const initializeBattle = useCallback(() => {
    const MAX_HAND_SIZE = 8;
    
    // 重置玩家狀態
    setPlayer({
      ...PLAYER_INITIAL_STATE
    });

    // 重置敵人狀態
    setCurrentEnemy(enemy);

    // 洗牌並初始化牌組
    const shuffledDeck = initializeBattleDeck(playerDeck);
    const drawCount = HAND_RULES.INITIAL_DRAW;
    const actualDrawCount = Math.min(drawCount, MAX_HAND_SIZE);
    const { drawnCards, remainingDeck } = drawCards(shuffledDeck, drawCount);

    setBattleDeck(remainingDeck);
    setHand(drawnCards);
    setDiscardPile([]);
    
    // 如果初始就超過上限，標記需要破碎的卡（用索引）
    if (drawCount > actualDrawCount) {
      setCardsToDiscard({ 
        startIndex: actualDrawCount, 
        endIndex: drawCount 
      });
    }
    
    setTurnCount(1);
    setBattleLog(['戰鬥開始！']);
    setGameState('ongoing');
  }, [playerDeck, enemy]);

  // 回合開始抽牌
  const startTurn = useCallback(() => {
    const MAX_HAND_SIZE = 8;
    const drawCount = HAND_RULES.DRAW_PER_TURN;
    
    // 計算可以保留幾張（不超過手牌上限）
    const availableSlots = MAX_HAND_SIZE - hand.length;
    const actualDrawCount = Math.min(drawCount, availableSlots);
    
    console.log('抽牌:', { hand: hand.length, drawCount, actualDrawCount, availableSlots }); // Debug
    
    if (battleDeck.length === 0) {
      // 如果牌組空了，將棄牌堆洗回牌組
      const shuffledDiscard = initializeBattleDeck(discardPile);
      setBattleDeck(shuffledDiscard);
      setDiscardPile([]);
      
      const { drawnCards, remainingDeck } = drawCards(shuffledDiscard, drawCount);
      
      console.log('牌組空了重洗:', { drawnCards: drawnCards.length, keep: actualDrawCount, destroy: drawCount - actualDrawCount }); // Debug
      
      setBattleDeck(remainingDeck);
      
      const currentHandLength = hand.length;
      
      // 先把所有卡都加入手牌（包括要破碎的）
      setHand(prev => [...prev, ...drawnCards]);
      
      // 標記超出上限的卡需要破碎（用索引標記）
      if (drawCount > actualDrawCount) {
        const startIndex = currentHandLength + actualDrawCount; // 從這個索引開始的卡要破碎
        const endIndex = currentHandLength + drawCount; // 到這個索引（不含）
        console.log('設置破碎索引:', { startIndex, endIndex }); // Debug
        setCardsToDiscard({ startIndex, endIndex });
      }
      
      addLog('棄牌堆重新洗入牌組');
    } else {
      const { drawnCards, remainingDeck } = drawCards(battleDeck, drawCount);
      
      console.log('正常抽牌:', { drawnCards: drawnCards.length, keep: actualDrawCount, destroy: drawCount - actualDrawCount }); // Debug
      
      setBattleDeck(remainingDeck);
      
      const currentHandLength = hand.length;
      
      // 先把所有卡都加入手牌（包括要破碎的）
      setHand(prev => [...prev, ...drawnCards]);
      
      // 標記超出上限的卡需要破碎（用索引標記）
      if (drawCount > actualDrawCount) {
        const startIndex = currentHandLength + actualDrawCount; // 從這個索引開始的卡要破碎
        const endIndex = currentHandLength + drawCount; // 到這個索引（不含）
        console.log('設置破碎索引:', { startIndex, endIndex }); // Debug
        setCardsToDiscard({ startIndex, endIndex });
      }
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

    // 回復 MP（每回合回滿到 10）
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

  // 清除丟棄卡片標記（並從手牌移除）
  const clearDiscardedCards = useCallback(() => {
    if (cardsToDiscard) {
      // 從手牌中移除指定索引範圍的卡片
      setHand(prev => {
        return prev.filter((card, index) => {
          return index < cardsToDiscard.startIndex || index >= cardsToDiscard.endIndex;
        });
      });
    }
    
    setCardsToDiscard(null);
  }, [cardsToDiscard]);

  return {
    // 狀態
    player,
    enemy: currentEnemy,
    hand,
    battleDeck,
    discardPile,
    turnCount,
    battleLog,
    gameState,
    cardsToDiscard,
    
    // 方法
    initializeBattle,
    playCard,
    endTurn,
    startTurn,
    clearDiscardedCards,
  };
};