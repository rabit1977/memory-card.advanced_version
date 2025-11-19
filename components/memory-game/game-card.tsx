'use client';

import { THEMES } from '@/lib/constants/game-config';
import { Card, ThemeType } from '@/lib/types/game-types';
import { cn } from '@/lib/utils/cn';
import { motion } from 'framer-motion';
import { Brain } from 'lucide-react';
import { memo } from 'react';
import { getIconSet } from './icon-components';

interface GameCardProps {
  card: Card;
  onClick: (card: Card) => void;
  theme: ThemeType;
}

export const GameCard = memo(({ card, onClick, theme }: GameCardProps) => {
  const themeConfig = THEMES[theme];
  const iconSet = getIconSet(themeConfig.iconSet);
  const CardIcon = iconSet[card.iconId % iconSet.length];

  const isFlipped = card.isFlipped || card.isMatched;
  const isClickable = !card.isFlipped && !card.isMatched;

  return (
    <motion.div
      className='relative w-full aspect-square cursor-pointer'
      style={{ perspective: '1000px' }}
      onClick={() => isClickable && onClick(card)}
      whileHover={isClickable ? { scale: 1.05 } : {}}
      whileTap={isClickable ? { scale: 0.95 } : {}}
    >
      <motion.div
        className='relative w-full h-full'
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
      >
        {/* Card Back (Hidden) */}
        <div
          className={cn(
            'absolute inset-0 w-full h-full rounded-2xl shadow-2xl',
            'flex items-center justify-center',
            'border-2 border-white/20',
            'backdrop-blur-sm',
            themeConfig.cardBack,
            'group-hover:border-white/40 transition-all',
            isClickable && 'hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]'
          )}
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(0deg)',
          }}
        >
          <Brain className='w-8 h-8 sm:w-10 sm:h-10 text-white/30' />

          {/* Glassmorphism overlay */}
          <div className='absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent' />
        </div>

        {/* Card Front (Revealed) */}
        <div
          className={cn(
            'absolute inset-0 w-full h-full rounded-2xl shadow-2xl',
            'flex items-center justify-center',
            'bg-gradient-to-br from-slate-800 to-slate-900',
            'border-2',
            card.isMatched
              ? 'border-green-500/60 ring-4 ring-green-500/30'
              : 'border-slate-700'
          )}
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <motion.div
            initial={false}
            animate={{
              scale: card.isMatched ? [1, 1.3, 1] : 1,
              rotate: card.isMatched ? [0, 10, -10, 0] : 0,
            }}
            transition={{ duration: 0.6 }}
          >
            <CardIcon
              className={cn(
                'w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14',
                'transition-all duration-300',
                card.isMatched ? 'text-green-400' : themeConfig.accent
              )}
            />
          </motion.div>

          {/* Matched glow effect */}
          {card.isMatched && (
            <motion.div
              className='absolute inset-0 rounded-2xl bg-green-500/10'
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
});

GameCard.displayName = 'GameCard';
