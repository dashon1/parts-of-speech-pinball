export type PartOfSpeech = 'noun' | 'verb' | 'adjective' | 'adverb';

export interface Word {
  text: string;
  partOfSpeech: PartOfSpeech;
}

export interface Sentence {
  text: string;
  words: Word[];
}

export interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

export interface Bumper {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: PartOfSpeech;
  color: string;
  glowColor: string;
  isHit: boolean;
}

export interface GameState {
  ball: Ball;
  bumpers: Bumper[];
  score: number;
  combo: number;
  level: number;
  currentSentence: Sentence;
  activeWordIndex: number;
  isPlaying: boolean;
  gameOver: boolean;
}

export interface Position {
  x: number;
  y: number;
}

export interface Velocity {
  vx: number;
  vy: number;
}