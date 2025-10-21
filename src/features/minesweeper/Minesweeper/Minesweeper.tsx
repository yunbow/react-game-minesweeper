import React from 'react';
import { GameHeader } from '../components/GameHeader';
import { DifficultySelector } from '../components/DifficultySelector';
import { GameBoard } from '../components/GameBoard';
import { useMinesweeper } from '../useMinesweeper';
import { DIFFICULTY_CONFIG } from '../../../Config';
import styles from './Minesweeper.module.css';

export const Minesweeper: React.FC = () => {
  const {
    gameState,
    handleCellClick,
    handleCellRightClick,
    resetGame,
    getResetEmoji
  } = useMinesweeper();

  const config = DIFFICULTY_CONFIG[gameState.difficulty];

  return (
    <div className={styles.minesweeper}>
      <GameHeader
        minesLeft={gameState.minesLeft}
        secondsElapsed={gameState.secondsElapsed}
        resetEmoji={getResetEmoji()}
        onReset={() => resetGame()}
      />
      <DifficultySelector
        currentDifficulty={gameState.difficulty}
        onDifficultyChange={resetGame}
      />
      <GameBoard
        board={gameState.board}
        cols={config.cols}
        onCellClick={handleCellClick}
        onCellRightClick={handleCellRightClick}
      />
    </div>
  );
};