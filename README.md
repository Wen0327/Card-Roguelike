# Roguelike 卡牌遊戲

一款基於 React 的純前端 Roguelike 卡牌遊戲。

## 專案結構

```
src/
├── components/           # React 組件
│   ├── Battle/          # 戰鬥相關
│   │   ├── BattleScene.jsx
│   │   └── BattleScene.css
│   ├── Player/          # 玩家相關
│   │   ├── PlayerStatus.jsx
│   │   └── PlayerStatus.css
│   ├── Enemy/           # 敵人相關
│   │   ├── Enemy.jsx
│   │   └── Enemy.css
│   └── Card/            # 卡片相關
│       ├── Card.jsx
│       └── Card.css
├── hooks/               # 自定義 Hooks
│   └── useBattle.js     # 戰鬥邏輯核心
├── utils/               # 工具函數
│   ├── damageCalculator.js  # 傷害計算（屬性克制）
│   └── deckManager.js       # 牌組管理
├── constants/           # 常量定義
│   └── gameConstants.js
├── data/                # 數據
│   └── cards/           # 卡片數據
│       ├── water_attack.json
│       └── fire_attack.json
├── App.jsx              # 主應用
├── App.css
└── index.js             # 入口文件
```

## 核心功能模組

### 1. 遊戲常量 (gameConstants.js)
定義了遊戲中的所有常量：
- 卡片屬性（水/火/草/無/混沌/聖潔）
- 卡片類型（攻擊/防禦/輔助）
- 屬性克制關係
- 傷害倍率（克制 1.35、被克制 0.75）
- 玩家初始狀態（HP: 100, MP: 10）
- 牌組規則（20-30張，單卡最多3張）

### 2. 傷害計算系統 (damageCalculator.js)
- `calculateAttributeMultiplier()` - 計算屬性克制倍率
- `calculateDamage()` - 計算最終傷害
- `getAttributeEffectText()` - 取得克制效果提示

**克制規則：**
- 水 → 火（1.35倍）
- 火 → 草（1.35倍）
- 草 → 水（1.35倍）
- 混沌 ↔ 聖潔（互相1.35倍）
- 無屬性不被克制

### 3. 牌組管理系統 (deckManager.js)
- `validateDeck()` - 驗證牌組合法性
- `shuffleArray()` - 洗牌（Fisher-Yates）
- `drawCards()` - 抽牌
- `initializeBattleDeck()` - 初始化戰鬥牌組

### 4. 戰鬥系統 (useBattle Hook)
完整的戰鬥邏輯管理：

**狀態管理：**
- 玩家狀態（HP, MP）
- 敵人狀態
- 牌組、手牌、棄牌堆
- 回合計數
- 戰鬥日誌
- 遊戲狀態（idle/ongoing/victory/defeat）

**核心方法：**
- `initializeBattle()` - 初始化戰鬥
- `playCard()` - 使用卡片
- `endTurn()` - 結束回合
- `startTurn()` - 開始新回合（抽牌、回復MP）

**戰鬥流程：**
1. 初始抽4張牌
2. 每回合開始前抽1張
3. 使用卡片消耗MP
4. 結束回合時敵人攻擊
5. 每回合回復3點MP
6. 牌組用完時自動洗回棄牌堆

## 遊戲規則

### 玩家設定
- HP: 100
- MP: 10
- 每回合回復 3 MP

### 牌組規則
- 必須包含 20-30 張卡片
- 同一張卡最多放 3 張
- 戰鬥開始時洗牌

### 戰鬥機制
1. **初始手牌：** 戰鬥開始抽 4 張牌
2. **回合抽牌：** 每回合開始前抽 1 張牌
3. **使用卡片：** 消耗對應 MP，造成傷害
4. **結束回合：** 敵人反擊，回復 MP
5. **勝利條件：** 擊敗所有敵人
6. **失敗條件：** HP 歸零

### 卡片使用
- 卡片使用後移至棄牌堆
- 牌組抽完後，棄牌堆洗回牌組
- 戰鬥結束時重置所有卡片

## 安裝與運行

```bash
# 安裝依賴
npm install

# 啟動開發服務器
npm start

# 建置生產版本
npm run build
```

## 開發建議

### 下一步可以加入的功能：
1. **防禦卡和輔助卡**
   - 防禦：增加護盾值
   - 輔助：回復HP/MP、抽牌等

2. **牌組編輯器**
   - UI 界面選擇卡片組成牌組
   - 驗證牌組合法性

3. **地下城系統**
   - 多個關卡
   - 不同難度的敵人
   - 關卡獎勵

4. **Roguelike 元素**
   - 隨機事件
   - 戰後獲得新卡片
   - 升級系統

5. **更多敵人類型**
   - 不同屬性的敵人
   - 特殊技能的敵人
   - Boss 戰

## 技術特點

- ✅ 完全模組化的架構
- ✅ 使用 React Hooks 管理狀態
- ✅ 清晰的職責分離
- ✅ 可擴展的設計
- ✅ 純前端實現，無需後端

## 授權

MIT License
