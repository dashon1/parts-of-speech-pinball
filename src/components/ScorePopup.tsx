import React from 'react';

interface ScorePopupProps {
  score: number;
  x: number;
  y: number;
  isPositive: boolean;
}

const ScorePopup: React.FC<ScorePopupProps> = ({ score, x, y, isPositive }) => {
  return (
    <div
      className="score-popup"
      style={{
        position: 'absolute',
        left: x,
        top: y,
        fontFamily: "'Orbitron', sans-serif",
        fontSize: '28px',
        fontWeight: 900,
        color: isPositive ? '#95e1d3' : '#ff6b6b',
        textShadow: isPositive
          ? '0 0 20px rgba(149, 225, 211, 0.8), 0 0 40px rgba(149, 225, 211, 0.6)'
          : '0 0 20px rgba(255, 107, 107, 0.8), 0 0 40px rgba(255, 107, 107, 0.6)',
        transform: 'translate(-50%, -50%)',
        animation: 'scorePopup 0.8s ease-out forwards',
        pointerEvents: 'none',
        zIndex: 100,
      }}
    >
      {isPositive ? '+' : ''}{score}
    </div>
  );
};

export default ScorePopup;