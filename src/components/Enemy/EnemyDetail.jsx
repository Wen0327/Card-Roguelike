import React from "react";
import "./EnemyDetail.css";

const ATTRIBUTE_NAMES = {
  water: "水",
  fire: "火",
  grass: "草",
  neutral: "無",
  chaos: "混沌",
  holy: "聖潔",
};

const ATTRIBUTE_COLORS = {
  water: { bg: "#E3F2FD", text: "#1976D2" },
  fire: { bg: "#FFEBEE", text: "#D32F2F" },
  grass: { bg: "#E8F5E9", text: "#388E3C" },
  neutral: { bg: "#FFFFFF", text: "#000000" },
  chaos: { bg: "#F3E5F5", text: "#7B1FA2" },
  holy: { bg: "#FFF9C4", text: "#F57F17" },
};

export const EnemyDetail = ({ enemy }) => {
  if (!enemy) {
    return <div className="enemy-detail-empty"></div>;
  }

  const hpPercentage = (enemy.hp / enemy.maxHp) * 100;
  const attributeColor = ATTRIBUTE_COLORS[enemy.attribute];

  return (
    <div className="enemy-detail">
      <div className="detail-header">
        <div
          className="attribute-badge"
          style={{
            backgroundColor: attributeColor.bg,
            color: attributeColor.text,
          }}
        >
          {ATTRIBUTE_NAMES[enemy.attribute]}
        </div>
        <h3>{enemy.name}</h3>
      </div>

      <div className="detail-content">
        <div className="detail-hp">
          <div className="detail-label-row">
            <span className="detail-label">HP</span>
            <span className="detail-hp-text">
              {enemy.hp} / {enemy.maxHp}
            </span>
          </div>
          <div className="detail-hp-bar-bg">
            <div
              className="detail-hp-bar-fill"
              style={{ width: `${hpPercentage}%` }}
            />
          </div>
        </div>

        <div className="detail-attack">
          <span className="detail-label">攻擊力</span>
          <span className="detail-value attack-value">{enemy.attack}</span>
        </div>
      </div>
    </div>
  );
};
