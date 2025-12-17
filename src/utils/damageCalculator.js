import { ATTRIBUTES, ATTRIBUTE_ADVANTAGE, DAMAGE_MULTIPLIERS } from '../constants/gameConstants';

/**
 * 計算屬性克制倍率
 * @param {string} attackerAttribute - 攻擊者屬性
 * @param {string} defenderAttribute - 防禦者屬性
 * @returns {number} 傷害倍率
 */
export const calculateAttributeMultiplier = (attackerAttribute, defenderAttribute) => {
  // 無屬性不被克制
  if (defenderAttribute === ATTRIBUTES.NEUTRAL) {
    return DAMAGE_MULTIPLIERS.NORMAL;
  }

  // 攻擊者無屬性，正常傷害
  if (attackerAttribute === ATTRIBUTES.NEUTRAL) {
    return DAMAGE_MULTIPLIERS.NORMAL;
  }

  // 混沌與聖潔互相克制時都是 1.35
  if (
    (attackerAttribute === ATTRIBUTES.CHAOS && defenderAttribute === ATTRIBUTES.HOLY) ||
    (attackerAttribute === ATTRIBUTES.HOLY && defenderAttribute === ATTRIBUTES.CHAOS)
  ) {
    return DAMAGE_MULTIPLIERS.ADVANTAGE;
  }

  // 檢查是否克制
  const advantages = ATTRIBUTE_ADVANTAGE[attackerAttribute] || [];
  if (advantages.includes(defenderAttribute)) {
    return DAMAGE_MULTIPLIERS.ADVANTAGE;
  }

  // 檢查是否被克制
  const disadvantages = ATTRIBUTE_ADVANTAGE[defenderAttribute] || [];
  if (disadvantages.includes(attackerAttribute)) {
    return DAMAGE_MULTIPLIERS.DISADVANTAGE;
  }

  return DAMAGE_MULTIPLIERS.NORMAL;
};

/**
 * 計算最終傷害
 * @param {number} baseDamage - 基礎傷害
 * @param {string} attackerAttribute - 攻擊者屬性
 * @param {string} defenderAttribute - 防禦者屬性
 * @returns {number} 最終傷害（四捨五入）
 */
export const calculateDamage = (baseDamage, attackerAttribute, defenderAttribute) => {
  const multiplier = calculateAttributeMultiplier(attackerAttribute, defenderAttribute);
  return Math.round(baseDamage * multiplier);
};

/**
 * 取得屬性克制提示文字
 * @param {string} attackerAttribute - 攻擊者屬性
 * @param {string} defenderAttribute - 防禦者屬性
 * @returns {string} 提示文字
 */
export const getAttributeEffectText = (attackerAttribute, defenderAttribute) => {
  const multiplier = calculateAttributeMultiplier(attackerAttribute, defenderAttribute);
  
  if (multiplier === DAMAGE_MULTIPLIERS.ADVANTAGE) {
    return '效果絕佳！';
  } else if (multiplier === DAMAGE_MULTIPLIERS.DISADVANTAGE) {
    return '效果不佳...';
  }
  return '';
};
