import React from 'react';
import { getPartOfSpeechColor } from '../data/sentences';

interface ScoreDisplayProps {
  score: number;
  combo: number;
  level: number;
  currentPartOfSpeech: string;
}

const ScoreDisplay: React.FC<ScoreDisplayProps> = ({
  score,
  combo,
  level,
  currentPartOfSpeech
}) => {
  const posColor = getPartOfSpeechColor(currentPartOfSpeech);

  return (
    <div
      className="score-display"
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 25px',
        marginBottom: '20px',
      }}
    >
      <div
        className="score-container"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <div
          className="score-label"
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: '14px',
            color: '#a0a0b0',
            letterSpacing: '2px',
          }}
        >
          SCORE
        </div>
        <div
          className="score-value"
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: '36px',
            fontWeight: 900,
            color: '#ffffff',
            textShadow: '0 0 20px rgba(255, 255, 255, 0.5)',
            minWidth: '120px',
          }}
        >
          {score.toString().padStart(5, '0')}
        </div>
      </div>

      <div
        className="combo-container"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        {combo > 1 && (
          <div
            className="combo-badge"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: '18px',
              fontWeight: 700,
              color: '#ffe66d',
              textShadow: '0 0 15px rgba(255, 230, 109, 0.8)',
              animation: 'comboPulse 0.5s ease-out',
            }}
          >
            x{combo} COMBO!
          </div>
        )}
      </div>

      <div
        className="level-container"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <div
          className="current-pos"
          style={{
            padding: '8px 16px',
            backgroundColor: `${posColor}20`,
            border: `2px solid ${posColor}`,
            borderRadius: '8px',
            fontFamily: "'Orbitron', sans-serif",
            fontSize: '14px',
            fontWeight: 600,
            color: posColor,
            textShadow: `0 0 10px ${posColor}`,
            letterSpacing: '1px',
          }}
        >
          {currentPartOfSpeech.toUpperCase()}
        </div>
        <div
          className="level-label"
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: '14px',
            color: '#a0a0b0',
            letterSpacing: '2px',
          }}
        >
          LVL {level}
        </div>
      </div>
    </div>
  );
};

export default ScoreDisplay;