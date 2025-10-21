import React from 'react';
import { Cell } from '../Cell';
import { Cell as CellType } from '../../types';
import styles from './GameBoard.module.css';

interface GameBoardProps {
  board: CellType[][];
  cols: number;
  onCellClick: (row: number, col: number) => void;
  onCellRightClick: (row: number, col: number, e: React.MouseEvent) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  board,
  cols,
  onCellClick,
  onCellRightClick
}) => {
  const boardStyle = {
    gridTemplateColumns: `repeat(${cols}, 1fr)`
  };

  return (
    <div className={styles.gameBoard} style={boardStyle}>
      {board.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <Cell
            key={`${rowIndex}-${colIndex}`}
            cell={cell}
            onClick={() => onCellClick(rowIndex, colIndex)}
            onRightClick={(e) => onCellRightClick(rowIndex, colIndex, e)}
          />
        ))
      )}
    </div>
  );
};