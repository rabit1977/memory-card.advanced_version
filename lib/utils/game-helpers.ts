import { Card, Difficulty, GameScore, BestScores } from '../types/game-types';
import { DIFFICULTY_SETTINGS } from '../constants/game-config';

/**
 * Shuffle array using Fisher-Yates algorithm
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Create deck of cards for the game
 */
export function createCardDeck(difficulty: Difficulty): Card[] {
  const pairCount = DIFFICULTY_SETTINGS[difficulty].pairs;
  const cards: Card[] = [];

  for (let i = 0; i < pairCount; i++) {
    cards.push(
      {
        id: i * 2,
        iconId: i,
        isFlipped: false,
        isMatched: false,
      },
      {
        id: i * 2 + 1,
        iconId: i,
        isFlipped: false,
        isMatched: false,
      }
    );
  }

  return shuffleArray(cards);
}

/**
 * Format time in MM:SS format
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Calculate game score
 */
export function calculateScore(moves: number, time: number): number {
  // Lower is better: penalize more moves and more time
  const movePenalty = moves * 10;
  const timePenalty = time;
  return Math.max(0, 10000 - movePenalty - timePenalty);
}

/**
 * Check if score is a new best
 */
export function isNewBestScore(
  currentScore: GameScore,
  bestScore: GameScore | null
): boolean {
  if (!bestScore) return true;
  
  // Better score = less time OR (same time but fewer moves)
  return (
    currentScore.time < bestScore.time ||
    (currentScore.time === bestScore.time && currentScore.moves < bestScore.moves)
  );
}

/**
 * Save best score to local storage
 */
export function saveBestScore(
  difficulty: Difficulty,
  score: GameScore,
  bestScores: BestScores
): BestScores {
  const currentBest = bestScores[difficulty];
  
  if (isNewBestScore(score, currentBest)) {
    return {
      ...bestScores,
      [difficulty]: score,
    };
  }
  
  return bestScores;
}