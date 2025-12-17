import { DECK_RULES } from '../constants/gameConstants';

/**
 * 驗證牌組是否合法
 * @param {Array} deck - 牌組陣列
 * @returns {Object} { isValid: boolean, errors: Array<string> }
 */
export const validateDeck = (deck) => {
  const errors = [];

  // 檢查牌組數量
  if (deck.length < DECK_RULES.MIN_CARDS) {
    errors.push(`牌組至少需要 ${DECK_RULES.MIN_CARDS} 張卡片`);
  }
  if (deck.length > DECK_RULES.MAX_CARDS) {
    errors.push(`牌組最多只能有 ${DECK_RULES.MAX_CARDS} 張卡片`);
  }

  // 檢查重複卡片數量
  const cardCount = {};
  deck.forEach(card => {
    const id = card.card_id;
    cardCount[id] = (cardCount[id] || 0) + 1;
  });

  Object.entries(cardCount).forEach(([cardId, count]) => {
    if (count > DECK_RULES.MAX_DUPLICATES) {
      errors.push(`卡片 ${cardId} 重複超過 ${DECK_RULES.MAX_DUPLICATES} 張`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * 洗牌（Fisher-Yates 演算法）
 * @param {Array} array - 要洗牌的陣列
 * @returns {Array} 洗好的新陣列
 */
export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * 從牌組抽牌
 * @param {Array} deck - 牌組
 * @param {number} count - 要抽的數量
 * @returns {Object} { drawnCards: Array, remainingDeck: Array }
 */
export const drawCards = (deck, count) => {
  const drawnCards = deck.slice(0, count);
  const remainingDeck = deck.slice(count);
  
  return {
    drawnCards,
    remainingDeck
  };
};

/**
 * 初始化戰鬥牌組（洗牌）
 * @param {Array} originalDeck - 原始牌組
 * @returns {Array} 洗好的牌組
 */
export const initializeBattleDeck = (originalDeck) => {
  return shuffleArray(originalDeck);
};
