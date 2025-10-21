import { useState, useCallback, useEffect } from 'react';
import { GameState, Difficulty } from './types';
import { DIFFICULTY_CONFIG } from '../../Config';
import {
  createEmptyBoard,
  placeMines,
  revealCell,
  revealAllMines,
  flagAllRemainingMines
} from './gameUtils';

export const useMinesweeper = () => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const difficulty: Difficulty = 'beginner';
    const config = DIFFICULTY_CONFIG[difficulty];
    return {
      board: createEmptyBoard(config.rows, config.cols),
      gameOver: false,
      isWin: false,
      firstClick: true,
      minesLeft: config.mines,
      cellsRevealed: 0,
      totalCells: config.rows * config.cols,
      secondsElapsed: 0,
      difficulty
    };
  });

  const [timerInterval, setTimerInterval] = useState<NodeJS.Timeout | null>(null);

  const startTimer = useCallback(() => {
    if (timerInterval) return;

    const interval = setInterval(() => {
      setGameState(prev => ({ ...prev, secondsElapsed: prev.secondsElapsed + 1 }));
    }, 1000);

    setTimerInterval(interval);
  }, [timerInterval]);

  const stopTimer = useCallback(() => {
    if (timerInterval) {
      clearInterval(timerInterval);
      setTimerInterval(null);
    }
  }, [timerInterval]);

  const resetGame = useCallback((newDifficulty?: Difficulty) => {
    const difficulty = newDifficulty || gameState.difficulty;
    const config = DIFFICULTY_CONFIG[difficulty];

    stopTimer();

    setGameState({
      board: createEmptyBoard(config.rows, config.cols),
      gameOver: false,
      isWin: false,
      firstClick: true,
      minesLeft: config.mines,
      cellsRevealed: 0,
      totalCells: config.rows * config.cols,
      secondsElapsed: 0,
      difficulty
    });
  }, [gameState.difficulty, stopTimer]);

  const handleCellClick = useCallback((row: number, col: number) => {
    if (gameState.gameOver) return;

    const cell = gameState.board[row][col];
    if (cell.isFlagged || cell.isRevealed) return;

    setGameState(prev => {
      let newBoard = [...prev.board];
      const config = DIFFICULTY_CONFIG[prev.difficulty];

      // Handle first click
      if (prev.firstClick) {
        newBoard = placeMines(newBoard, config, row, col);
        startTimer();
      }

      // Check if clicked on mine
      if (newBoard[row][col].isMine) {
        const mineRevealedBoard = revealAllMines(newBoard);
        stopTimer();
        return {
          ...prev,
          board: mineRevealedBoard,
          gameOver: true,
          isWin: false,
          firstClick: false
        };
      }

      // Reveal cell
      const { newBoard: revealedBoard, cellsRevealed } = revealCell(newBoard, row, col, config);
      const totalCellsRevealed = prev.cellsRevealed + cellsRevealed;

      // Check win condition
      const nonMineCells = prev.totalCells - config.mines;
      const isWin = totalCellsRevealed >= nonMineCells;

      let finalBoard = revealedBoard;
      if (isWin) {
        finalBoard = flagAllRemainingMines(revealedBoard);
        stopTimer();
      }

      return {
        ...prev,
        board: finalBoard,
        cellsRevealed: totalCellsRevealed,
        gameOver: isWin,
        isWin,
        firstClick: false,
        minesLeft: isWin ? 0 : prev.minesLeft
      };
    });
  }, [gameState, startTimer, stopTimer]);

  const handleCellRightClick = useCallback((row: number, col: number, e: React.MouseEvent) => {
    e.preventDefault();
    if (gameState.gameOver || gameState.firstClick) return;

    const cell = gameState.board[row][col];
    if (cell.isRevealed) return;

    setGameState(prev => {
      const newBoard = prev.board.map(row => row.map(cell => ({ ...cell })));
      const targetCell = newBoard[row][col];

      targetCell.isFlagged = !targetCell.isFlagged;
      const minesLeftChange = targetCell.isFlagged ? -1 : 1;

      return {
        ...prev,
        board: newBoard,
        minesLeft: prev.minesLeft + minesLeftChange
      };
    });
  }, [gameState]);

  const getResetEmoji = useCallback(() => {
    if (gameState.isWin) return '😎';
    if (gameState.gameOver) return '😵';
    return '😊';
  }, [gameState.isWin, gameState.gameOver]);

  useEffect(() => {
    return () => {
      if (timerInterval) {
        clearInterval(timerInterval);
      }
    };
  }, [timerInterval]);

  return {
    gameState,
    handleCellClick,
    handleCellRightClick,
    resetGame,
    getResetEmoji
  };
};