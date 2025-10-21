export type Difficulty = 'beginner' | 'intermediate' | 'expert';

export interface DifficultyConfig {
  rows: number;
  cols: number;
  mines: number;
}

export interface Cell {
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  value: number;
}

export interface GameState {
  board: Cell[][];
  gameOver: boolean;
  isWin: boolean;
  firstClick: boolean;
  minesLeft: number;
  cellsRevealed: number;
  totalCells: number;
  secondsElapsed: number;
  difficulty: Difficulty;
}