import { DifficultyConfig, ThemeConfig } from '../types/game-types';

export const DIFFICULTY_SETTINGS: Record<string, DifficultyConfig> = {
  easy: {
    pairs: 6,
    cols: 'grid-cols-3 sm:grid-cols-4',
    name: 'Easy',
  },
  medium: {
    pairs: 10,
    cols: 'grid-cols-4 sm:grid-cols-5',
    name: 'Medium',
  },
  hard: {
    pairs: 18,
    cols: 'grid-cols-6 sm:grid-cols-6',
    name: 'Expert',
  },
  extreme: {
    pairs: 24,
    cols: 'grid-cols-8',
    name: 'Extreme',
  },
};

export const THEMES: Record<string, ThemeConfig> = {
  tech: {
    name: 'Cyber Tech',
    bg: 'from-slate-900 via-slate-800 to-slate-900',
    cardBack: 'bg-gradient-to-br from-indigo-600 to-indigo-700',
    accent: 'text-indigo-400',
    iconSet: 'tech',
  },
  space: {
    name: 'Deep Space',
    bg: 'from-violet-950 via-fuchsia-950 to-violet-950',
    cardBack: 'bg-gradient-to-br from-fuchsia-600 to-fuchsia-700',
    accent: 'text-fuchsia-400',
    iconSet: 'space',
  },
  ocean: {
    name: 'Ocean Dreams',
    bg: 'from-blue-900 via-cyan-900 to-teal-900',
    cardBack: 'bg-gradient-to-br from-cyan-600 to-cyan-700',
    accent: 'text-cyan-400',
    iconSet: 'ocean', // Create new icon set
  },
  arcade: {
    name: 'Retro Arcade',
    bg: 'from-zinc-900 via-neutral-900 to-zinc-900',
    cardBack: 'bg-gradient-to-br from-emerald-600 to-emerald-700',
    accent: 'text-emerald-400',
    iconSet: 'arcade',
  },
};

export const ANIMATION_DURATIONS = {
  cardFlip: 500,
  cardMatch: 600,
  cardMismatch: 1000,
  confetti: 3000,
};

export const STORAGE_KEYS = {
  bestScores: 'memory-game-best-scores',
  soundEnabled: 'memory-game-sound-enabled',
  lastTheme: 'memory-game-last-theme',
  lastDifficulty: 'memory-game-last-difficulty',
};
