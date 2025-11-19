'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { DIFFICULTY_SETTINGS, STORAGE_KEYS } from '../constants/game-config';
import {
  BestScores,
  Card,
  Difficulty,
  GameScore,
  GameStatus,
  ThemeType,
} from '../types/game-types';
import { createCardDeck, saveBestScore } from '../utils/game-helpers';
import { useLocalStorage } from '@/hooks/use-local-storage';

export function useGameState() {
  // Persistent state
  const [bestScores, setBestScores] = useLocalStorage<BestScores>(
    STORAGE_KEYS.bestScores,
    { easy: null, medium: null, hard: null }
  );
  const [soundEnabled, setSoundEnabled] = useLocalStorage(
    STORAGE_KEYS.soundEnabled,
    true
  );

  // Game state
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<Card[]>([]);
  const [matches, setMatches] = useState(0);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [gameStatus, setGameStatus] = useState<GameStatus>('menu');

  // Settings
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [theme, setTheme] = useState<ThemeType>('tech');

  // Timer ref
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Start/Resume timer
   */
  useEffect(() => {
    if (isPlaying && gameStatus === 'playing') {
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, gameStatus]);

  /**
   * Initialize a new game
   */
  const initializeGame = useCallback(() => {
    const newCards = createCardDeck(difficulty);

    setCards(newCards);
    setFlippedCards([]);
    setMatches(0);
    setMoves(0);
    setTime(0);
    setGameStatus('playing');
    setIsPlaying(true);
    setIsProcessing(false);
  }, [difficulty]);

  /**
   * Handle card click
   */
  const handleCardClick = useCallback(
    (clickedCard: Card) => {
      // Prevent action if processing or card already selected
      if (
        isProcessing ||
        flippedCards.length >= 2 ||
        clickedCard.isFlipped ||
        clickedCard.isMatched
      ) {
        return;
      }

      // Flip the card
      setCards((current) =>
        current.map((card) =>
          card.id === clickedCard.id ? { ...card, isFlipped: true } : card
        )
      );

      const newFlipped = [...flippedCards, clickedCard];
      setFlippedCards(newFlipped);

      // Check for match when 2 cards are flipped
      if (newFlipped.length === 2) {
        setMoves((prev) => prev + 1);
        setIsProcessing(true);

        const [first, second] = newFlipped;
        const isMatch = first.iconId === second.iconId;

        if (isMatch) {
          // Match found
          setTimeout(() => {
            setCards((current) =>
              current.map((card) =>
                card.id === first.id || card.id === second.id
                  ? { ...card, isMatched: true }
                  : card
              )
            );

            setMatches((prev) => {
              const newMatches = prev + 1;
              const totalPairs = DIFFICULTY_SETTINGS[difficulty].pairs;

              // Check if game is won
              if (newMatches === totalPairs) {
                setGameStatus('won');
                setIsPlaying(false);

                // Save best score
                const currentScore: GameScore = {
                  time,
                  moves: moves + 1, // +1 because move hasn't updated yet
                  date: new Date().toISOString(),
                };

                const newBestScores = saveBestScore(
                  difficulty,
                  currentScore,
                  bestScores
                );
                setBestScores(newBestScores);
              }

              return newMatches;
            });

            setFlippedCards([]);
            setIsProcessing(false);
          }, 600);
        } else {
          // No match
          setTimeout(() => {
            setCards((current) =>
              current.map((card) =>
                card.id === first.id || card.id === second.id
                  ? { ...card, isFlipped: false }
                  : card
              )
            );
            setFlippedCards([]);
            setIsProcessing(false);
          }, 1000);
        }
      }
    },
    [
      isProcessing,
      flippedCards,
      difficulty,
      time,
      moves,
      bestScores,
      setBestScores,
    ]
  );

  /**
   * Pause/Resume game
   */
  const togglePause = useCallback(() => {
    if (gameStatus === 'playing') {
      setGameStatus('paused');
      setIsPlaying(false);
    } else if (gameStatus === 'paused') {
      setGameStatus('playing');
      setIsPlaying(true);
    }
  }, [gameStatus]);

  /**
   * Return to menu
   */
  const returnToMenu = useCallback(() => {
    setGameStatus('menu');
    setIsPlaying(false);
    setCards([]);
    setFlippedCards([]);
    setMatches(0);
    setMoves(0);
    setTime(0);
  }, []);

  /**
   * Restart current game
   */
  const restartGame = useCallback(() => {
    initializeGame();
  }, [initializeGame]);

  /**
   * Change difficulty (from menu only)
   */
  const changeDifficulty = useCallback(
    (newDifficulty: Difficulty) => {
      if (gameStatus === 'menu') {
        setDifficulty(newDifficulty);
      }
    },
    [gameStatus]
  );

  /**
   * Change theme (from menu only)
   */
  const changeTheme = useCallback(
    (newTheme: ThemeType) => {
      if (gameStatus === 'menu') {
        setTheme(newTheme);
      }
    },
    [gameStatus]
  );

  /**
   * Toggle sound
   */
  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, [setSoundEnabled]);

  return {
    // State
    cards,
    flippedCards,
    matches,
    moves,
    time,
    isPlaying,
    isProcessing,
    gameStatus,
    difficulty,
    theme,
    soundEnabled,
    bestScores,

    // Actions
    initializeGame,
    handleCardClick,
    togglePause,
    returnToMenu,
    restartGame,
    changeDifficulty,
    changeTheme,
    toggleSound,
  };
}
