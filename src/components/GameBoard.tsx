import React from 'react';
import Ball from './Ball';
import Bumper from './Bumper';
import Launcher from './Launcher';
import { Ball as BallType, Bumper as BumperType } from '../types';

interface GameBoardProps {
  ball: BallType;
  bumpers: BumperType[];
  activePartOfSpeech: string;
  isPlaying: boolean;
  onLaunch: () => void;
  onBumperHit: (bumperId: string) => void;
}

const GameBoard: React.FC<GameBoardProps> = ({
  ball,
  bumpers,
  activePartOfSpeech,
  isPlaying,
  onLaunch,
  onBumperHit
}) => {
  const boardWidth = 800;
  const boardHeight = 650;

  return (
    <div
      className="game-board"
      style={{
        position: 'relative',
        width: boardWidth,
        height: boardHeight,
        backgroundColor: '#0f0f1a',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 0 50px rgba(0, 0, 0, 0.8), inset 0 0 100px rgba(255, 255, 255, 0.02)',
        border: '4px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      {/* Background gradient effect */}
      <div
        className="board-background"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 30%, rgba(78, 205, 196, 0.05) 0%, transparent 50%), radial-gradient(circle at 20% 70%, rgba(255, 107, 107, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(255, 230, 109, 0.05) 0%, transparent 50%)',
          pointerEvents: 'none',
        }}
      />

      {/* Grid lines for arcade feel */}
      <div
        className="grid-overlay"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          pointerEvents: 'none',
        }}
      />

      {/* Bumpers */}
      {bumpers.map(bumper => (
        <Bumper
          key={bumper.id}
          bumper={bumper}
          isActive={bumper.type === activePartOfSpeech}
          onHit={onBumperHit}
        />
      ))}

      {/* Ball */}
      <Ball ball={ball} trail={isPlaying} />

      {/* Launcher */}
      <Launcher
        onLaunch={onLaunch}
        isReady={!isPlaying}
        ballColor={ball.color}
      />
    </div>
  );
};

export default GameBoard;