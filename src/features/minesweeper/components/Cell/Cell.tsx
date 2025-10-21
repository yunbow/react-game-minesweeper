import React from 'react';
import { Cell as CellType } from '../../types';
import styles from './Cell.module.css';

interface CellProps {
  cell: CellType;
  onClick: () => void;
  onRightClick: (e: React.MouseEvent) => void;
}

export const Cell: React.FC<CellProps> = ({ cell, onClick, onRightClick }) => {
  const { isRevealed, isFlagged, isMine, value } = cell;

  const cellClasses = [
    styles.cell,
    isRevealed && styles.revealed,
    isRevealed && isMine && styles.mine,
    isFlagged && styles.flagged,
    isRevealed && value > 0 && styles[`value${value}` as keyof typeof styles]
  ].filter(Boolean).join(' ');

  const displayContent = () => {
    if (isFlagged) return '';
    if (!isRevealed) return '';
    if (isMine) return '💣';
    if (value > 0) return value;
    return '';
  };

  return (
    <div
      className={cellClasses}
      onClick={onClick}
      onContextMenu={onRightClick}
    >
      {displayContent()}
    </div>
  );
};