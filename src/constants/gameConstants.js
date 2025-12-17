// 卡片屬性
export const ATTRIBUTES = {
  WATER: 'water',
  FIRE: 'fire',
  GRASS: 'grass',
  NEUTRAL: 'neutral',
  CHAOS: 'chaos',
  HOLY: 'holy'
};

// 卡片類型
export const CARD_TYPES = {
  ATTACK: 'attack',
  DEFENSE: 'defense',
  SUPPORT: 'support'
};

// 屬性克制關係
export const ATTRIBUTE_ADVANTAGE = {
  [ATTRIBUTES.WATER]: [ATTRIBUTES.FIRE],
  [ATTRIBUTES.FIRE]: [ATTRIBUTES.GRASS],
  [ATTRIBUTES.GRASS]: [ATTRIBUTES.WATER],
  [ATTRIBUTES.CHAOS]: [ATTRIBUTES.HOLY],
  [ATTRIBUTES.HOLY]: [ATTRIBUTES.CHAOS],
  [ATTRIBUTES.NEUTRAL]: []
};

// 克制倍率
export const DAMAGE_MULTIPLIERS = {
  ADVANTAGE: 1.35,      // 克制
  DISADVANTAGE: 0.75,   // 被克制
  NORMAL: 1.0           // 正常
};

// 玩家初始狀態
export const PLAYER_INITIAL_STATE = {
  maxHp: 100,
  hp: 100,
  maxMp: 10,
  mp: 10
};

// 牌組規則
export const DECK_RULES = {
  MIN_CARDS: 20,
  MAX_CARDS: 30,
  MAX_DUPLICATES: 3
};

// 手牌規則
export const HAND_RULES = {
  INITIAL_DRAW: 4,
  DRAW_PER_TURN: 1,
  MAX_HAND_SIZE: 10
};
