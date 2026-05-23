import { Bumper, PartOfSpeech } from '../types';
import { getPartOfSpeechColor, getPartOfSpeechGlow } from '../data/sentences';

export const createBumpers = (
  boardWidth: number,
  _boardHeight: number
): Bumper[] => {
  const bumperWidth = 140;
  const bumperHeight = 100;
  const padding = 30;
  const topMargin = 100;

  const centerX = boardWidth / 2;
  const leftX = centerX - bumperWidth - padding;
  const rightX = centerX + padding;

  const types: PartOfSpeech[] = ['noun', 'verb', 'adjective', 'adverb'];

  const positions = [
    { x: leftX, y: topMargin },
    { x: rightX, y: topMargin },
    { x: leftX, y: topMargin + bumperHeight + padding },
    { x: rightX, y: topMargin + bumperHeight + padding }
  ];

  return types.map((type, index) => ({
    id: `bumper-${type}`,
    x: positions[index].x,
    y: positions[index].y,
    width: bumperWidth,
    height: bumperHeight,
    type,
    color: getPartOfSpeechColor(type),
    glowColor: getPartOfSpeechGlow(type),
    isHit: false
  }));
};

export const markBumperHit = (
  bumpers: Bumper[],
  bumperId: string
): Bumper[] => {
  return bumpers.map(bumper =>
    bumper.id === bumperId
      ? { ...bumper, isHit: true }
      : bumper
  );
};

export const resetBumperHits = (bumpers: Bumper[]): Bumper[] => {
  return bumpers.map(bumper => ({ ...bumper, isHit: false }));
};

export const getBumperBounds = (bumper: Bumper): { left: number; right: number; top: number; bottom: number } => {
  return {
    left: bumper.x,
    right: bumper.x + bumper.width,
    top: bumper.y,
    bottom: bumper.y + bumper.height
  };
};