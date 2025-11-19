export type Difficulty = 'easy' | 'medium' | 'hard';
export type ThemeType = 'tech' | 'space' | 'arcade';
export type GameStatus = 'menu' | 'playing' | 'paused' | 'won';

export interface Card {
  id: number;
  iconId: number;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  cards: Card[];
  flippedCards: Card[];
  matches: number;
  moves: number;
  time: number;
  isPlaying: boolean;
  isProcessing: boolean;
  status: GameStatus;
  difficulty: Difficulty;
  theme: ThemeType;
  soundEnabled: boolean;
  bestScores: BestScores;
}

export interface BestScores {
  easy: GameScore | null;
  medium: GameScore | null;
  hard: GameScore | null;
}

export interface GameScore {
  time: number;
  moves: number;
  date: string;
}

export interface ThemeConfig {
  name: string;
  bg: string;
  cardBack: string;
  accent: string;
  iconSet: string;
}

export interface DifficultyConfig {
  pairs: number;
  cols: string;
  name: string;
}
