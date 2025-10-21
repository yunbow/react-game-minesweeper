import { Cell, DifficultyConfig } from './types';

export const createEmptyBoard = (rows: number, cols: number): Cell[][] => {
  return Array(rows).fill(null).map(() =>
    Array(cols).fill(null).map(() => ({
      isMine: false,
      isRevealed: false,
      isFlagged: false,
      value: 0
    }))
  );
};

export const placeMines = (
  board: Cell[][],
  config: DifficultyConfig,
  firstRow: number,
  firstCol: number
): Cell[][] => {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  let minesPlaced = 0;

  while (minesPlaced < config.mines) {
    const row = Math.floor(Math.random() * config.rows);
    const col = Math.floor(Math.random() * config.cols);

    if ((row !== firstRow || col !== firstCol) && !newBoard[row][col].isMine) {
      newBoard[row][col].isMine = true;
      minesPlaced++;
    }
  }

  return calculateCellValues(newBoard, config);
};

export const calculateCellValues = (board: Cell[][], config: DifficultyConfig): Cell[][] => {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));

  for (let row = 0; row < config.rows; row++) {
    for (let col = 0; col < config.cols; col++) {
      if (newBoard[row][col].isMine) continue;

      let mineCount = 0;
      forEachNeighbor(row, col, config, (r, c) => {
        if (newBoard[r][c].isMine) mineCount++;
      });

      newBoard[row][col].value = mineCount;
    }
  }

  return newBoard;
};

export const forEachNeighbor = (
  row: number,
  col: number,
  config: DifficultyConfig,
  callback: (r: number, c: number) => void
): void => {
  for (let r = Math.max(0, row - 1); r <= Math.min(config.rows - 1, row + 1); r++) {
    for (let c = Math.max(0, col - 1); c <= Math.min(config.cols - 1, col + 1); c++) {
      if (r !== row || c !== col) {
        callback(r, c);
      }
    }
  }
};

export const revealCell = (
  board: Cell[][],
  row: number,
  col: number,
  config: DifficultyConfig
): { newBoard: Cell[][], cellsRevealed: number } => {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  let cellsRevealed = 0;

  const revealRecursively = (r: number, c: number): void => {
    const cell = newBoard[r][c];

    if (cell.isRevealed || cell.isFlagged) return;

    cell.isRevealed = true;
    cellsRevealed++;

    if (cell.value === 0) {
      forEachNeighbor(r, c, config, (nr, nc) => {
        revealRecursively(nr, nc);
      });
    }
  };

  revealRecursively(row, col);
  return { newBoard, cellsRevealed };
};

export const revealAllMines = (board: Cell[][]): Cell[][] => {
  return board.map(row =>
    row.map(cell => ({
      ...cell,
      isRevealed: cell.isMine ? true : cell.isRevealed
    }))
  );
};

export const flagAllRemainingMines = (board: Cell[][]): Cell[][] => {
  return board.map(row =>
    row.map(cell => ({
      ...cell,
      isFlagged: cell.isMine && !cell.isFlagged ? true : cell.isFlagged
    }))
  );
};