import React from 'react';
import { Button } from '../../../../components/Button';
import { Display } from '../../../../components/Display';
import styles from './GameHeader.module.css';

interface GameHeaderProps {
  minesLeft: number;
  secondsElapsed: number;
  resetEmoji: string;
  onReset: () => void;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  minesLeft,
  secondsElapsed,
  resetEmoji,
  onReset
}) => {
  return (
    <div className={styles.gameHeader}>
      <Display value={minesLeft} icon="💣" />
      <Button variant="reset" onClick={onReset}>
        {resetEmoji}
      </Button>
      <Display value={secondsElapsed} icon="⏱️" />
    </div>
  );
};