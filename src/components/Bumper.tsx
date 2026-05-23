import React from 'react';
import { Bumper as BumperType, PartOfSpeech } from '../types';
import { partOfSpeechLabels } from '../data/sentences';

interface BumperProps {
  bumper: BumperType;
  isActive: boolean;
  onHit: (bumperId: string) => void;
}

const Bumper: React.FC<BumperProps> = ({ bumper, isActive, onHit }) => {
  const isHit = bumper.isHit;

  return (
    <div
      className={`bumper ${isHit ? 'bumper-hit' : ''} ${isActive ? 'bumper-active' : ''}`}
      style={{
        position: 'absolute',
        left: bumper.x,
        top: bumper.y,
        width: bumper.width,
        height: bumper.height,
        backgroundColor: 'rgba(15, 15, 26, 0.9)',
        border: `3px solid ${bumper.color}`,
        borderRadius: '12px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: isActive
          ? `0 0 30px ${bumper.glowColor}, 0 0 60px ${bumper.glowColor}, inset 0 0 30px ${bumper.glowColor}`
          : `0 0 15px ${bumper.glowColor}`,
        transition: 'all 0.2s ease',
        transform: isHit ? 'scale(1.05)' : 'scale(1)',
      }}
    >
      <div
        className="bumper-label"
        style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: '24px',
          fontWeight: 700,
          color: bumper.color,
          textShadow: `0 0 10px ${bumper.color}`,
          letterSpacing: '2px',
        }}
      >
        {partOfSpeechLabels[bumper.type]}
      </div>
      <div
        className="bumper-icon"
        style={{
          marginTop: '8px',
          fontSize: '32px',
        }}
      >
        {getIconForPartOfSpeech(bumper.type)}
      </div>
    </div>
  );
};

const getIconForPartOfSpeech = (type: PartOfSpeech): string => {
  switch (type) {
    case 'noun':
      return '◉';
    case 'verb':
      return '⚡';
    case 'adjective':
      return '✦';
    case 'adverb':
      return '◇';
    default:
      return '○';
  }
};

export default Bumper;