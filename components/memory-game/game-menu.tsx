'use client';

import { DIFFICULTY_SETTINGS, THEMES } from '@/lib/constants/game-config';
import { BestScores, Difficulty, ThemeType } from '@/lib/types/game-types';
import { cn } from '@/lib/utils/cn';
import { formatTime } from '@/lib/utils/game-helpers';
import { motion } from 'framer-motion';
import { Brain, Play, Trophy } from 'lucide-react';

interface GameMenuProps {
  selectedDifficulty: Difficulty;
  selectedTheme: ThemeType;
  bestScores: BestScores;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onThemeChange: (theme: ThemeType) => void;
  onStartGame: () => void;
}

export function GameMenu({
  selectedDifficulty,
  selectedTheme,
  bestScores,
  onDifficultyChange,
  onThemeChange,
  onStartGame,
}: GameMenuProps) {
  const currentTheme = THEMES[selectedTheme];

  return (
    <motion.div
      className={cn(
        'min-h-screen w-full flex items-center justify-center p-4',
        'bg-linear-to-br',
        currentTheme.bg
      )}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className='max-w-md w-full bg-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/20'
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        {/* Logo */}
        <motion.div
          className='flex items-center justify-center mb-8'
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className='bg-linear-to-br from-indigo-500 to-purple-600 p-5 rounded-2xl shadow-xl'>
            <Brain className='w-12 h-12 text-white' />
          </div>
        </motion.div>

        {/* Title */}
        <h1 className='text-4xl font-bold text-center mb-2 bg-clip-text text-transparent bg-linear-to-r from-indigo-200 via-purple-200 to-pink-200'>
          MindMatch Pro
        </h1>
        <p className='text-center text-white/60 mb-8'>
          Exercise your memory in style
        </p>

        <div className='space-y-6'>
          {/* Theme Selection */}
          <div>
            <label className='text-xs font-bold uppercase tracking-wider text-white/50 mb-3 block'>
              Theme
            </label>
            <div className='grid grid-cols-3 gap-3'>
              {(Object.keys(THEMES) as ThemeType[]).map((themeKey) => {
                const theme = THEMES[themeKey];
                const isSelected = selectedTheme === themeKey;

                return (
                  <motion.button
                    key={themeKey}
                    onClick={() => onThemeChange(themeKey)}
                    className={cn(
                      `p-3 rounded-xl border-2 transition-all `,
                      isSelected
                        ? 'bg-white/30 border-white/60 shadow-lg scale-105'
                        : 'bg-black/20 border-white/10 hover:bg-white/10 hover:border-white/30'
                    )}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className='text-sm font-medium capitalize mb-2 text-slate-300'>
                      {themeKey}
                    </div>
                    <div
                      className={cn(
                        'h-2 w-full rounded-full',
                        `bg-linear-to-r ${theme.bg}`
                      )}
                    />
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Difficulty Selection */}
          <div>
            <label className='text-xs font-bold uppercase tracking-wider text-white/50 mb-3 block'>
              Difficulty
            </label>
            <div className='grid grid-cols-3 gap-3'>
              {(Object.keys(DIFFICULTY_SETTINGS) as Difficulty[]).map(
                (diffKey) => {
                  const diff = DIFFICULTY_SETTINGS[diffKey];
                  const isSelected = selectedDifficulty === diffKey;
                  const bestScore = bestScores[diffKey];

                  return (
                    <motion.button
                      key={diffKey}
                      onClick={() => onDifficultyChange(diffKey)}
                      className={cn(
                        'p-3 rounded-xl border-2 transition-all relative overflow-hidden',
                        isSelected
                          ? 'bg-white/30 border-white/60 shadow-lg scale-105'
                          : 'bg-black/20 border-white/10 hover:bg-white/10 hover:border-white/30'
                      )}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className='capitalize font-semibold mb-1 text-slate-300'>
                        {diffKey}
                      </div>
                      {bestScore && (
                        <div className='text-[10px] text-white/60 flex items-center justify-center gap-1'>
                          <Trophy className='w-3 h-3' />
                          {formatTime(bestScore.time)}
                        </div>
                      )}
                      <div className='text-[10px] text-white/40 mt-1'>
                        {diff.pairs} pairs
                      </div>
                    </motion.button>
                  );
                }
              )}
            </div>
          </div>

          {/* Start Button */}
          <motion.button
            onClick={onStartGame}
            className='w-full py-4 bg-white text-slate-900 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all shadow-xl flex items-center justify-center gap-2 group'
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Play className='w-5 h-5 fill-current group-hover:scale-110 transition-transform' />
            Start Game
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
