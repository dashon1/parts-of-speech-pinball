import React from 'react';
import { Word } from '../types';
import { getPartOfSpeechColor } from '../data/sentences';

interface SentenceDisplayProps {
  words: Word[];
  activeIndex: number;
}

const SentenceDisplay: React.FC<SentenceDisplayProps> = ({ words, activeIndex }) => {
  return (
    <div
      className="sentence-display"
      style={{
        backgroundColor: 'rgba(15, 15, 26, 0.85)',
        border: '2px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '16px',
        padding: '20px 30px',
        marginBottom: '30px',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div
        className="words-container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {words.map((word, index) => {
          const isActive = index === activeIndex;
          const isCompleted = index < activeIndex;
          const color = getPartOfSpeechColor(word.partOfSpeech);

          return (
            <div
              key={index}
              className={`word ${isActive ? 'word-active' : ''} ${isCompleted ? 'word-completed' : ''}`}
              style={{
                position: 'relative',
                padding: '8px 16px',
                fontSize: '20px',
                fontFamily: "'Inter', sans-serif",
                fontWeight: isActive ? 600 : 400,
                color: isCompleted ? 'rgba(255, 255, 255, 0.4)' : '#ffffff',
                backgroundColor: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                transform: isActive ? 'scale(1.1)' : 'scale(1)',
              }}
            >
              {word.text}
              {isActive && (
                <div
                  className="word-underline"
                  style={{
                    position: 'absolute',
                    bottom: '4px',
                    left: '10%',
                    width: '80%',
                    height: '3px',
                    backgroundColor: color,
                    borderRadius: '2px',
                    boxShadow: `0 0 10px ${color}, 0 0 20px ${color}`,
                  }}
                />
              )}
              {isActive && (
                <div
                  className="word-glow"
                  style={{
                    position: 'absolute',
                    inset: '-4px',
                    borderRadius: '12px',
                    backgroundColor: color,
                    opacity: 0.15,
                    filter: 'blur(8px)',
                    animation: 'pulse 1.5s ease-in-out infinite',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SentenceDisplay;