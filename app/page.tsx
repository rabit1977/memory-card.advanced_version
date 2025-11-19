'use client';

import { GameBoard } from '../components/memory-game/game-board';
import { GameHeader } from '../components/memory-game/game-header';
import { GameMenu } from '../components/memory-game/game-menu';
import { VictoryModal } from '../components/memory-game/victory-modal';
import { THEMES } from '../lib/constants/game-config';
import { useGameState } from '../lib/hooks/use-game-state';
import { cn } from '../lib/utils/cn';
import { isNewBestScore } from '../lib/utils/game-helpers';

export default function MemoryGamePage() {
  const {
    // State
    cards,
    moves,
    time,
    gameStatus,
    difficulty,
    theme,
    soundEnabled,
    isPlaying,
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
  } = useGameState();

  const currentTheme = THEMES[theme];

  // Check if current game is a new best
  const isNewBest =
    gameStatus === 'won' &&
    isNewBestScore(
      { time, moves, date: new Date().toISOString() },
      bestScores[difficulty]
    );

  // Render Menu
  if (gameStatus === 'menu') {
    return (
      <GameMenu
        selectedDifficulty={difficulty}
        selectedTheme={theme}
        bestScores={bestScores}
        onDifficultyChange={changeDifficulty}
        onThemeChange={changeTheme}
        onStartGame={initializeGame}
      />
    );
  }

  // Render Game
  return (
    <div
      className={cn(
        'min-h-screen w-full flex flex-col font-sans',
        'bg-gradient-to-br transition-colors duration-700',
        currentTheme.bg
      )}
    >
      {/* Header */}
      <GameHeader
        moves={moves}
        time={time}
        soundEnabled={soundEnabled}
        isPlaying={isPlaying}
        themeName={currentTheme.name}
        onToggleSound={toggleSound}
        onTogglePause={togglePause}
        onReturnToMenu={returnToMenu}
      />

      {/* Game Board */}
      <GameBoard
        cards={cards}
        difficulty={difficulty}
        theme={theme}
        onCardClick={handleCardClick}
      />

      {/* Victory Modal */}
      <VictoryModal
        isOpen={gameStatus === 'won'}
        difficulty={difficulty}
        moves={moves}
        time={time}
        isNewBest={isNewBest}
        onPlayAgain={restartGame}
        onReturnToMenu={returnToMenu}
      />

      {/* Pause Overlay */}
      {gameStatus === 'paused' && (
        <div className='fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm'>
          <div className='text-center'>
            <h2 className='text-4xl font-bold text-white mb-4'>Paused</h2>
            <p className='text-white/60 mb-6'>Game is paused</p>
            <button
              onClick={togglePause}
              className='px-8 py-3 bg-white text-slate-900 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all'
            >
              Resume
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
