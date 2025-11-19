'use client';

import { DIFFICULTY_SETTINGS } from '@/lib/constants/game-config';
import { Difficulty } from '@/lib/types/game-types';
import { formatTime } from '@/lib/utils/game-helpers';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { Confetti } from './confetti';

interface VictoryModalProps {
  isOpen: boolean;
  difficulty: Difficulty;
  moves: number;
  time: number;
  isNewBest: boolean;
  onPlayAgain: () => void;
  onReturnToMenu: () => void;
}

export function VictoryModal({
  isOpen,
  difficulty,
  moves,
  time,
  isNewBest,
  onPlayAgain,
  onReturnToMenu,
}: VictoryModalProps) {
  const difficultyName = DIFFICULTY_SETTINGS[difficulty].name;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <Confetti />

          <motion.div
            className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className='bg-white text-slate-900 rounded-3xl p-8 max-w-md w-full shadow-2xl overflow-hidden relative'
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ duration: 0.5, type: 'spring' }}
            >
              {/* Background decoration */}
              <div className='absolute top-0 right-0 w-64 h-64 bg-yellow-200/20 rounded-full blur-3xl -z-10' />
              <div className='absolute bottom-0 left-0 w-64 h-64 bg-indigo-200/20 rounded-full blur-3xl -z-10' />

              {/* Trophy Icon */}
              <motion.div
                className='w-20 h-20 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg'
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.2, type: 'spring' }}
              >
                <Trophy className='w-10 h-10 text-yellow-600' />
              </motion.div>

              {/* Title */}
              <motion.h2
                className='text-3xl font-bold text-center mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent'
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Level Complete!
              </motion.h2>

              <motion.p
                className='text-center text-slate-600 mb-2'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                You mastered the{' '}
                <span className='font-semibold'>{difficultyName}</span>{' '}
                difficulty
              </motion.p>

              {/* New Best Badge */}
              {isNewBest && (
                <motion.div
                  className='flex items-center justify-center gap-2 mb-6 text-sm font-medium text-amber-600'
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <Sparkles className='w-4 h-4' />
                  New Best Score!
                  <Sparkles className='w-4 h-4' />
                </motion.div>
              )}

              {/* Stats */}
              <motion.div
                className='grid grid-cols-2 gap-4 mb-8 mt-6'
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className='bg-gradient-to-br from-slate-50 to-slate-100 p-5 rounded-2xl shadow-sm'>
                  <div className='text-slate-400 text-xs uppercase font-bold mb-1.5 tracking-wider'>
                    Final Time
                  </div>
                  <div className='text-3xl font-mono font-bold text-slate-800 tabular-nums'>
                    {formatTime(time)}
                  </div>
                </div>
                <div className='bg-gradient-to-br from-slate-50 to-slate-100 p-5 rounded-2xl shadow-sm'>
                  <div className='text-slate-400 text-xs uppercase font-bold mb-1.5 tracking-wider'>
                    Total Moves
                  </div>
                  <div className='text-3xl font-mono font-bold text-slate-800 tabular-nums'>
                    {moves}
                  </div>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                className='space-y-3'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <motion.button
                  onClick={onPlayAgain}
                  className='w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg flex items-center justify-center gap-2'
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <RotateCcw className='w-5 h-5' />
                  Play Again
                </motion.button>

                <motion.button
                  onClick={onReturnToMenu}
                  className='w-full py-4 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2'
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ArrowLeft className='w-5 h-5' />
                  Back to Menu
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
