'use client';

import { DIFFICULTY_SETTINGS } from '@/lib/constants/game-config';
import { Card, Difficulty, ThemeType } from '@/lib/types/game-types';
import { cn } from '@/lib/utils/cn';
import { motion } from 'framer-motion';
import { GameCard } from './game-card';

interface GameBoardProps {
  cards: Card[];
  difficulty: Difficulty;
  theme: ThemeType;
  onCardClick: (card: Card) => void;
}

export function GameBoard({
  cards,
  difficulty,
  theme,
  onCardClick,
}: GameBoardProps) {
  const { cols } = DIFFICULTY_SETTINGS[difficulty];

  return (
    <motion.main
      className='flex-1 flex items-center justify-center p-4 sm:p-6 overflow-y-auto'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className={cn('grid gap-3 sm:gap-4 w-full max-w-5xl mx-auto', cols)}
        initial='hidden'
        animate='visible'
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.03,
            },
          },
        }}
      >
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            variants={{
              hidden: { opacity: 0, scale: 0.8, y: 20 },
              visible: {
                opacity: 1,
                scale: 1,
                y: 0,
                transition: {
                  type: 'spring',
                  stiffness: 100,
                },
              },
            }}
          >
            <GameCard card={card} onClick={onCardClick} theme={theme} />
          </motion.div>
        ))}
      </motion.div>
    </motion.main>
  );
}
