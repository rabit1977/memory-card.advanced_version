'use client';

import { cn } from '@/lib/utils/cn';
import { formatTime } from '@/lib/utils/game-helpers';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw, Timer, Volume2, VolumeX } from 'lucide-react';

interface GameHeaderProps {
  moves: number;
  time: number;
  soundEnabled: boolean;
  isPlaying: boolean;
  themeName: string;
  onToggleSound: () => void;
  onTogglePause: () => void;
  onReturnToMenu: () => void;
}

export function GameHeader({
  moves,
  time,
  soundEnabled,
  isPlaying,
  themeName,
  onToggleSound,
  onTogglePause,
  onReturnToMenu,
}: GameHeaderProps) {
  return (
    <motion.header
      className='w-full p-4 sm:p-6 backdrop-blur-xl bg-black/20 border-b border-white/10 sticky top-0 z-40 text-white/80'
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
    >
      <div className='max-w-7xl mx-auto flex justify-between items-center'>
        {/* Left: Menu Button & Theme Name */}
        <div className='flex items-center gap-3'>
          <button
            onClick={onReturnToMenu}
            className={cn(
              'p-2.5 rounded-xl',
              'bg-white/10 hover:bg-white/20',
              'border border-white/10 hover:border-white/20',
              'transition-all duration-200',
              'hover:scale-105 active:scale-95'
            )}
            aria-label='Return to menu'
          >
            <RotateCcw className='w-5 h-5' />
          </button>
          <h2 className='font-bold text-lg hidden sm:block'>{themeName}</h2>
        </div>

        {/* Center: Stats */}
        <div className='flex items-center gap-4 sm:gap-8'>
          <div className='text-center'>
            <span className='text-[10px] sm:text-xs uppercase tracking-wider text-white/50 font-bold block'>
              Moves
            </span>
            <motion.span
              key={moves}
              className='text-xl sm:text-2xl font-mono font-bold block mt-0.5'
              initial={{ scale: 1.3, color: '#fbbf24' }}
              animate={{ scale: 1, color: '#ffffff' }}
              transition={{ duration: 0.3 }}
            >
              {moves}
            </motion.span>
          </div>

          <div className='h-10 w-px bg-white/20' />

          <div className='text-center'>
            <span className='text-[10px] sm:text-xs uppercase tracking-wider text-white/50 font-bold block'>
              Time
            </span>
            <div className='flex items-center gap-1.5 mt-0.5'>
              <Timer className='w-4 h-4 text-white/60' />
              <span className='text-xl sm:text-2xl font-mono font-bold tabular-nums'>
                {formatTime(time)}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Controls */}
        <div className='flex gap-2'>
          <button
            onClick={onTogglePause}
            className={cn(
              'p-2.5 rounded-xl',
              'bg-white/10 hover:bg-white/20',
              'border border-white/10 hover:border-white/20',
              'transition-all duration-200',
              'hover:scale-105 active:scale-95'
            )}
            aria-label={isPlaying ? 'Pause game' : 'Resume game'}
          >
            {isPlaying ? (
              <Pause className='w-5 h-5' />
            ) : (
              <Play className='w-5 h-5' />
            )}
          </button>

          <button
            onClick={onToggleSound}
            className={cn(
              'p-2.5 rounded-xl',
              'bg-white/10 hover:bg-white/20',
              'border border-white/10 hover:border-white/20',
              'transition-all duration-200',
              'hover:scale-105 active:scale-95'
            )}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
          >
            {soundEnabled ? (
              <Volume2 className='w-5 h-5' />
            ) : (
              <VolumeX className='w-5 h-5 text-white/40' />
            )}
          </button>
        </div>
      </div>
    </motion.header>
  );
}
